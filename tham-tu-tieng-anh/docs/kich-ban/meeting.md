# Vụ 8 — The Meeting at the Town Hall / Phiên họp ở Uỷ ban (kịch bản)

Mã vụ: `meeting` · tiền tố manh mối, phòng, nhịp (beat), cờ (flag), thử thách: `mt_` · tên đồ đạc và kiểu sàn/tường tự vẽ: `meeting_…`
Vụ lớn cuối Mùa 1 (khoảng 60 phút, 6 phòng, 4 chương). Không có con hạc mới cho tuyến `cranes` (sáu con đã đủ câu SAVE THE OLD SHOPS ON BACH DANG STREET): con hạc thứ bảy của vụ này chỉ là một manh mối (`mt_crane7`), không khai `C.crane`.

Đã đối chiếu với `docs/kich-ban/00-chung.md` (tên, hạt giống §4, tiền tố, ngữ pháp, nhân vật), với ghi chú `C.notes`, manh mối và kết thúc của mọi vụ trước (`bracelet`, `teddy`, `recipe`, `stone`, `tet`, `film`) và các chuyện nhỏ (`headline`, `riddle`, `review`, `oldbook`, `lostcat`), và với `rules()` trong `tests/content.test.js` (dòng `meeting` của bảng `ALL`: 6 phòng, 4 chương, 4 nghi phạm, 12–16 manh mối, 36–56 từ, 5–8 bài học, 55–80 thử thách). Không cần sửa dòng ấy: vụ có 6 phòng, 4 chương, 4 nghi phạm, **15 manh mối**, **46 từ**, **7 bài học**, **68 thử thách**.

**Ngữ pháp được dùng (ôn Unit 1–7):** hiện tại đơn và trạng từ tần suất (always, usually, often, sometimes, never) · there is / there are, giới từ chỉ vị trí, ’s · hiện tại tiếp diễn (đang làm, kế hoạch sắp tới), tả ngoại hình và tính cách · chỉ đường, so sánh hơn (bigger, older, more modern, braver) · danh từ đếm được / không đếm được (a, some, many, much, How many / How much, a piece of, a pack of), must / mustn’t · should / shouldn’t, some / any · câu hỏi Wh- (What, What time, When, Where, Who, Why, How, How many, How often), and / but / so / because · can / can’t, câu mệnh lệnh, let’s.
**Không có thì quá khứ** (không was / were / did / -ed quá khứ). Chuyện đã xảy ra ở các vụ trước kể bằng lời dẫn tiếng Việt, hoặc bằng hiện tại đơn kiểu “kể chuyện” như các vụ trước (*Every evening, my dad talks on the phone with Khang*). Không dùng bị động, không dùng *be going to*, không dùng *sold out* (nói *There isn’t any White Crane paper today*). Tính từ *closed* (đóng cửa) dùng như Vụ 5, 7.

---

## 1. Thẻ vụ án

| Trường | Giá trị |
|---|---|
| id | `meeting` |
| title / titleVi | The Meeting at the Town Hall / Phiên họp ở Uỷ ban |
| grade · unit · order · size | 6 · 7 · 8 · `big` |
| place | `townhall` (Uỷ ban nhân dân phường) |
| after | `['film']` |
| minutes | 60 |
| cover | `mt_cranes` (bảy con hạc xếp thành hàng) |
| culprit | `vy` (người gấp hạc; **không phải kẻ xấu**: tiếng “thủ phạm” chỉ là tên trường dữ liệu) |
| start | `{ room: 'mt_home', x: 10, y: 6.4 }` (trong phòng của thám tử, ngay trên cửa ra phố) |
| focus | Ôn tập Unit 1–7: hiện tại đơn và trạng từ tần suất · there is / there are, giới từ · hiện tại tiếp diễn, tả người · chỉ đường, so sánh hơn · đếm được / không đếm được, must / mustn’t · should / shouldn’t, some / any · câu hỏi Wh-, and / but / so / because |
| blurb | Chiều nay lúc 4 giờ, Uỷ ban phường họp để quyết định: có cho Công ty Quách Phát xây trung tâm thương mại trên phố Bạch Đằng hay không. Tiệm bánh nhà Lan đã treo biển bán. Bạn chỉ có một buổi chiều để chứng minh các vụ ở nhà hàng, chợ Tết và rạp chiếu phim có chung một người đứng sau. Và sáng nay, trên bậc cửa nhà bạn, có một con hạc giấy thứ bảy… Ai là người gấp những con hạc ấy? |
| names (tên riêng, không cần nghĩa) | Quach, Phat, Tuong, Vy, Lan, Phong, Long, Thu, Ha, Tuan, Nam, Hanh, Thanh, Ngoc, Diep, Kim, Sang, Khang, Luc, Tu, Kien, Quan, Mai, Tien, Bach, Dang, Xu, Dong, Sao, Hai, Duong, Dinh, Tokyo, Tet, Mr, Mrs, Ms, VND, SAVE, THE, OLD, SHOPS, ON, BACH, DANG, STREET, QUACH, PHAT, TUONG, VY, NAM, HANH, KIM, LIVE, OFF |
| ranks (68 thử thách × 10 = tối đa 680) | 0 Thám tử tập sự · 360 Thám tử nhí · 510 Thám tử tài ba · 600 Thám tử lừng danh |

**Hai câu hỏi của vụ:**
1. **Ai đứng sau mọi chuyện?** Ghép manh mối của ba vụ trên Bảng điều tra: danh thiếp của Khang (Vụ 4), lời khai của Lực (Vụ 6), lịch phát sóng thật (Vụ 7). Ở phòng lưu trữ Uỷ ban, chính **bản kế hoạch Quách Phát nộp cho Uỷ ban** ghi danh sách những cửa hàng nói “KHÔNG”, và người “nói chuyện” với họ luôn là “Khang, trợ lý của chúng tôi”. Ảnh công an chụp đồ của Khang còn có **chiếc mũ bảo hiểm đen dán ngôi sao đỏ** và xấp thiệp vàng: Khang là người trả tiền cho anh Sang viết lời chê (chuyện nhỏ `review`). Những nơi gặp chuyện xui chính là những nơi đã từ chối Quách Phát.
2. **Ai gấp những con hạc?** Bốn người bị nghi: anh Tuấn, chị Thu Hà, Nam, Vy. Ba người đầu có chứng cứ ngoại phạm đúng như các vụ trước đã gieo (Tuấn phụ tiệm bánh cả ngày hôm khu vui chơi; chị Thu Hà ở bệnh viện khi con hạc SHOPS xuất hiện; Nam ở câu lạc bộ rô-bốt sáng Tết). Chi tiết chỉ ra Vy:
   - **Nét chữ:** trên mọi con hạc, **chữ A không có gạch ngang mà có một dấu chấm nhỏ ở giữa**. Bảng giá của anh Tuấn, sổ của chị Thu Hà, dòng đặt báo của Nam: chữ A đều có gạch ngang. Trong sổ khách của Uỷ ban, Vy tự viết tên mình bằng mực xanh, chữ in hoa: **QUACH TUONG VY**, chữ A có chấm.
   - **Giấy:** sáu con hạc đều gấp bằng giấy **White Crane** (in mờ một con hạc nhỏ ở góc), chỉ hiệu sách ông Thanh trên phố Bạch Đằng bán, và chỉ một khách mua: “một cô bé ít nói, tóc dài”, sáng Chủ nhật nào cũng tới lúc 7 giờ 30 (hiệu sách ở ngay cạnh tiệm bánh nhà Lan: con hạc đầu tiên xuất hiện ở bậu cửa sổ phòng bà Hạnh vào một sáng Chủ nhật). Sáng nay hết giấy: người mặc áo mưa viết vào sổ đặt hàng “WHITE CRANE PAPER · 2 PACKS · PLEASE!”, chữ A có chấm, rồi đặt con hạc thứ bảy. Con hạc thứ bảy không có dấu hạc nhỏ: mở ra thì đó là **giấy viết thư của Công ty Quách Phát**, một lời dặn ông Quách gửi Khang.
   - **Ảnh 4:47 của Nam** (từ máy ảnh của lớp): ở góc phòng truyền thống, một bạn gái tóc dài, áo xanh ngọc, đang gấp hạc; cạnh bạn ấy là **chiếc cặp màu hồng treo một ngôi sao giấy** (đúng chiếc cặp Vy mang ở Uỷ ban).
   - **Có mặt mọi lần:** khu vui chơi, nhà hàng, bảo tàng, chợ Tết, rạp Sao Mai (các vụ trước đã ghi), và sáng Chủ nhật ở hiệu sách cạnh nhà Lan.
   - **Vì sao:** sổ khách cho biết họ của Vy là **Quách**: Vy là con gái ông Quách (người đàn ông mặc vest xám ở nhà hàng bác Tư và ở chợ hoa ngày Tết). Vy nghe bố nói chuyện điện thoại với Khang, thương bố nhưng cũng thương những cửa hàng cũ, quá nhút nhát để nói thẳng, nên để lại hạc giấy cho thám tử.

Kết: Vy dịu dàng nhận mình là người gấp hạc (bước kết luận `accuse`). Ở phiên họp, bạn và bác Long trình bằng chứng; ông Quách xin lỗi (ông chỉ dặn Khang “lịch sự, đừng gây chuyện”, Khang tự ý làm quá tay và ông đã không ngăn), bỏ kế hoạch, góp tiền sửa các cửa hàng cũ. Chị Thu Hà đăng bài nói sự thật. Bà Hạnh mở lại tiệm bánh, mời cả phố ăn bánh. Gợi mở Mùa 2: thư mời Đội thám tử Xứ Đông tới cuộc thi rô-bốt ở Tokyo.

---

## 2. Nhân vật

| Mã | Tên hiện trong game | Vai (role) | Nghi phạm? | Ghi chú |
|---|---|---|---|---|
| `me` | (thám tử, người chơi) | | | nói “I”, được gọi là “detective” |
| `lan` | Lan | Lớp 6A, bạn thân, nhà có tiệm bánh | | buồn vì tiệm bánh treo biển bán; vẫn cố cười; cuối vụ ôm Vy |
| `phong` | Phong | Lớp 6B, đồng đội trong Đội thám tử Xứ Đông | | vẫn nhanh nhảu, lập danh sách bốn nghi phạm, mỗi lần đoán lại tự nhắc “Bằng chứng trước đã!”; bạn cùng lớp với Vy mà chưa bao giờ biết bố Vy là ai |
| `long` | Mr. Long | Bác bảo vệ trường, công an đã nghỉ hưu | | dẫn dắt; nhờ bạn cũ ở đồn công an gửi ảnh đồ đạc của Khang; **giúp trình bằng chứng ở phiên họp** |
| `thuha` | Thu Ha | Phóng viên *Báo Phố Bạch Đằng* | **có** | luôn cầm máy ảnh, bút mực xanh, hay chụp hạc giấy; con hạc nhỏ vẽ bằng mực xanh trên bản nháp của chị (chuyện nhỏ `headline`). Ngoại phạm: thẻ khách bệnh viện ngày đi bảo tàng (9:00–12:40, con hạc SHOPS tìm thấy 12:30). Tóc ngắn. Cuối vụ đăng bài nói sự thật |
| `tuan` | Tuan | Anh họ Lan, 15 tuổi, phụ tiệm bánh | **có** | cao; ngày nào cũng gấp bìa trắng thành hộp bánh, viết bảng giá bằng phấn xanh chữ in hoa; có mặt ở nhà bà Hạnh hôm con hạc SAVE xuất hiện. Ngoại phạm: sổ phụ việc của bà Hạnh (hôm khu vui chơi anh phụ tiệm từ 7 giờ sáng tới 6 giờ chiều) |
| `nam` | Nam | Lớp 6A, mê máy ảnh và rô-bốt | **có** | đi đâu cũng chụp ảnh, chụp cả những con hạc; mua giấy trắng khổ to cho rô-bốt. Ngoại phạm: ảnh đội rô-bốt lúc 9:50 sáng Tết. Chính Nam đưa ra **ảnh 4:47** từ máy ảnh của lớp |
| `vy` | Vy | Lớp 6B, con gái ông Quách | **có — người gấp hạc** | tóc dài, áo xanh ngọc, cặp hồng treo ngôi sao giấy; rất ít nói, nhút nhát, để ý mọi thứ; gấp giấy suốt. Không phải kẻ xấu: nhận lời rất dịu dàng, mọi người cảm ơn và khen Vy dũng cảm |
| `hanh` | Grandma Hanh | Bà nội Lan, chủ tiệm bánh | | buồn vì tiệm đóng cửa; giữ sổ phụ việc; cuối vụ mở lại tiệm, mời cả phố ăn bánh |
| `quach` | Mr. Quach | Giám đốc Công ty Quách Phát | | vest xám, kính; người đàn ông mặc vest xám ở nhà hàng (Vụ 4) và chợ hoa (Vụ 6). Muốn xây trung tâm thương mại, tin lời Khang, chối Khang làm cho mình; cuối vụ xúc động trước con gái, xin lỗi, bỏ kế hoạch, góp tiền sửa phố |
| `thanh` (mới) | Mr. Thanh | Chủ hiệu sách cũ trên phố Bạch Đằng | | ngoài sáu mươi, tóc bạc, mũ nồi nâu, kính; hiền, thích đùa; hiệu sách “BOOKS” nằm giữa tiệm bánh và quán trà cô Kim (như chuyện nhỏ `review`, `headline`); bán giấy White Crane; mở cửa 8 giờ sáng, tối treo cuốn sổ đặt hàng ở cửa |
| `ngoc` (mới) | Ms. Ngoc | Cán bộ Uỷ ban phường (bàn tiếp đón, phòng lưu trữ) | | khoảng ba mươi tuổi, áo sơ mi trắng, nghiêm túc mà vui vẻ; nhắc nội quy “must / mustn’t”; cuối vụ nhắc Phong không được la hét |
| `diep` (mới) | Mrs. Diep | Chủ tịch Uỷ ban phường, chủ trì phiên họp | | ngoài năm mươi, tóc bob muối tiêu, áo đỏ sẫm, kính; công bằng, điềm tĩnh |
| `cokim` | Mrs. Kim | Chủ quán trà cạnh hiệu sách | | (đã có trong chuyện nhỏ `review`) quán mở từ 7 giờ sáng; thấy người mặc áo mưa sáng nay |
| `sang` | Sang | Anh sinh viên từng viết lời chê thuê (chuyện nhỏ `review`) | | nay ngồi ghế dài vẽ tiệm bánh, “lần này vẽ thật”; nhớ chiếc mũ bảo hiểm đen dán ngôi sao đỏ |
| `tu` | Mr. Tu | Bác đầu bếp nhà hàng Bếp nhà Tư | | chân đã lành, đi chống gậy cho chắc; dự phiên họp |
| `banam` | Mrs. Nam | Bà bán bánh chưng ở chợ cũ | | cổ tay đã khỏi; dự phiên họp |

Đúng 4 người `suspect: true`: `tuan`, `thuha`, `nam`, `vy`.
Chỉ được nhắc (không khai trong `C.people`): Khang (đang bị công an giữ từ vụ rạp Sao Mai), Lực, ông Kiên, anh Quân, anh Dũng, chú Hùng, ông Tâm, bố mẹ Lan.

Hình tạm cho nhân vật mới (khai trong `data.js`: `TT.cast.looks.<mã> = TT.cast.looks.<mã> || {…}`):
- `thanh`: `{ sex: 'm', skin: '#e6b98e', hair: '#d8d8dc', style: 'cap', hat: '#6b4f3a', shirt: '#8a6f4e', pants: '#3e3a36', adult: true, glasses: true }` (khác ông Tâm: không ria, có mũ nồi).
- `ngoc`: `{ sex: 'f', skin: '#f2c8a0', hair: '#1e1612', style: 'bun', shirt: '#f4f1ea', pants: '#2f3f66', adult: true }`.
- `diep`: `{ sex: 'f', skin: '#e8bd94', hair: '#5a5a60', style: 'bob', shirt: '#9a3b45', pants: '#2d2a30', adult: true, glasses: true }`.
- `cokim`, `sang`: chép **đúng** hình đã khai trong `cases/review/data.js` (cùng mã, có `||`), để hai nơi trông giống nhau dù vụ nào được nạp trước:
  `cokim: { sex: 'f', skin: '#f1c9a0', hair: '#2a1d16', style: 'long', shirt: '#3f9a7a', pants: '#3b3a4a', adult: true, apron: '#eef4e4' }` · `sang: { sex: 'm', skin: '#e4b48a', hair: '#15110e', style: 'cap', hat: '#16171b', shirt: '#4d6fb0', pants: '#2b2f3a', adult: true }`.
(`lan`, `phong`, `long`, `thuha`, `tuan`, `nam`, `vy`, `hanh`, `quach`, `tu`, `banam` đã có trong `cases/chung.js`. Vy: tóc dài, áo xanh ngọc `#7ec8c0`, cặp hồng `#e86aa0`; ông Quách: vest xám đậm, kính — đúng hình “người đàn ông mặc vest xám” của Vụ 4.)

---

## 3. Sáu phòng

Bản đồ: `mt_home` (phòng thám tử) ↔ (cửa dưới / cửa trên trái của phố) `mt_street` (phố Bạch Đằng) ↔ (cửa trên giữa) `mt_bookshop` (hiệu sách) · `mt_street` ↔ (cửa phải / cửa trái) `mt_lobby` (sảnh Uỷ ban) ↔ (cửa trên) `mt_archive` (phòng lưu trữ) · `mt_lobby` ↔ (cửa phải) `mt_meeting` (phòng họp).
Mọi phòng dùng kiểu sàn/tường (hoặc xung quanh) **do vụ này tự đăng ký** (`meeting_…`), nên không trùng nơi nào. Không phòng nào dùng lại mã phòng của vụ cũ.

### `mt_home` — Detective’s Room / Phòng của thám tử (trong nhà, phòng bắt đầu)
- Sàn `meeting_homefloor` (ván gỗ màu mật ong ấm, có tấm thảm tròn xanh than ở giữa vẽ luôn vào sàn) · tường `meeting_homewall` (giấy dán tường xanh bạc hà nhạt điểm sao trắng nhỏ, một ô cửa sổ rèm vàng ở góc trên trái), màu tường `#bfe3d6`.
- Cửa: tường dưới (10, 8) → `mt_street` (tới 3, 2), nhãn “Bach Dang Street”.
- Đồ đạc:
  - `meeting_board` — **Bảng điều tra** lớn bằng gỗ bần trên tường: ảnh nhân vật, giấy tờ, những sợi chỉ đỏ đan chéo (phẳng, trên tường, trang trí), (10.0, 0.7), 10.0 × 1.2.
  - Bốn cái ghim trên bảng (phẳng, trên tường, **bấm được**, không chồng lên nhau):
    - `meeting_pin_card` — tấm danh thiếp trắng nhỏ dưới ảnh nhà hàng (`mt_pin_card`), (6.2, 0.8), 1.4 × 0.9.
    - `meeting_pin_luc` — tờ giấy kẻ dòng ghi lời khai, dưới ảnh chợ Tết (`mt_pin_luc`), (8.4, 0.8), 1.4 × 0.9.
    - `meeting_pin_tv` — tờ lịch phát sóng có dòng bóng đá gạch đỏ, dưới ảnh rạp (`mt_pin_tv`), (10.6, 0.8), 1.4 × 0.9.
    - `meeting_cranebox` — chiếc hộp giấy trong, trống (đồ của phòng, phẳng), (13.2, 0.8), 2.0 × 0.9.
    - `meeting_pin_cranes` — sáu con hạc trắng xếp hàng trong hộp ấy (`mt_pin_cranes`, when `['!beat:mt_pin_cranes_look']`: bạn lấy cả bảy con kẹp vào sổ tay nên hộp trống từ đó), (13.2, 0.7), 2.0 × 0.7.
    - `meeting_pin_photos` — bốn tấm ảnh Phong ghim ngay dưới hộp (`mt_pin_photos`, when `['beat:mt_phong_four']`), (13.2, 1.15), 2.0 × 0.3.
  - `bed` (2.6, 3.4), 2.2 × 2.4 · `desk` (16.6, 2.5), 2.4 × 1.0 · `chair` (16.6, 3.6), 0.8 × 0.7 · `lamp` (18.5, 1.4) · `schoolbag` (14.4, 6.8) · `plant` (1.4, 7.0). Không đặt gì ở x 9–11 sát tường dưới (cửa).
- Người: Lan (7.4, 4.6) (chương 1) · Phong (13.4, 4.6) (chương 1, chỉ hiện sau khi xem hàng hạc).

### `mt_street` — Bach Dang Street / Phố Bạch Đằng (ngoài trời)
- Sàn `meeting_pavement` (gạch vuông xám xanh, vài vũng nước nhỏ sau cơn mưa sáng, một hàng gạch đỏ dọc mép đường phía dưới) · xung quanh `meeting_street` (phía trên, từ trái sang phải: **nhà thám tử** — ngôi nhà nhỏ tường vàng, cửa gỗ xanh lá ở ô x 3; **tiệm bánh Hanh’s Bakery** — mái hiên sọc đỏ trắng, cửa cuốn kéo xuống một nửa, tấm biển “FOR SALE” — x 5–9; **hiệu sách “BOOKS”** mặt tiền xanh đậm, cửa ở ô x 11; **quán trà “KIM’S TEA”** mặt tiền xanh lá, đồng hồ cũ trên tường — x 13–16; x 17–18: hàng cây và cột đèn; phía dưới: lòng đường, vài chiếc xe máy đỗ).
- Cửa: tường trên (3, 0) → `mt_home` (tới 10, 7), nhãn “Home” · tường trên (11, 0) → `mt_bookshop` (tới 10, 7), nhãn “Bookshop” · tường phải (19, 4) → `mt_lobby` (tới 1, 4), nhãn “Town Hall”.
- Đồ đạc:
  - `meeting_step` — bậc cửa đá nhà thám tử (đồ của phòng, phẳng), (3.5, 1.3), 1.0 × 0.6. (Ngay dưới cửa nhà, không chồng lên ô cửa.)
  - `meeting_stepcrane` — con hạc giấy màu kem nằm trên bậc cửa (phẳng). **Bấm được** (`mt_step`), (3.5, 1.3), 1.0 × 0.6; mất đi khi bạn đã cầm con hạc (`!clue:mt_crane7`).
  - `meeting_menu` — tấm bảng giá chữ A đứng, viết phấn xanh “HANH’S BAKERY · CAKES 5,000 · BREAD 3,000 · CLOSED TODAY” (rắn). **Bấm được** (`mt_menu`), (5.4, 1.5), 1.0 × 0.8.
  - `meeting_forsale` — tấm biển “FOR SALE” trên cửa cuốn tiệm bánh (phẳng, trên tường). **Bấm được** (`mt_forsale`, chỉ idle), (7.6, 0.7), 1.0 × 0.7.
  - `meeting_boxes` — chồng hộp bánh bằng bìa trắng (rắn), (8.9, 2.0), 1.0 × 0.8.
  - `meeting_signpost` — cột biển chỉ đường “TOWN HALL →” (rắn). **Bấm được** (`mt_signpost`, chỉ idle), (17.8, 2.2), 0.6 × 0.9.
  - `table` (15.4, 3.6), 1.6 × 0.9 · `stool` (14.2, 3.8) (bàn trà trước quán cô Kim) · `bench` (14.6, 6.9), 2.4 × 0.7 · `tree` (1.2, 6.8) · `tree` (18.6, 6.8).
- Người (chương 2): bà Hạnh (4.4, 2.8) · anh Tuấn (7.2, 3.0), bên trái chồng hộp bánh · Nam (9.8, 5.4) · chị Thu Hà (12.4, 3.6), trước hiệu sách · cô Kim (16.8, 3.2), bên phải bàn trà · anh Sang (12.8, 6.6), bên trái ghế dài. (Chương 3): Lan (17.6, 5.2), dưới cột biển chỉ đường (lùi sang phải để không đứng chồng lên ghế dài).

### `mt_bookshop` — Thanh’s Bookshop / Hiệu sách ông Thanh (trong nhà)
- Sàn `meeting_oldboards` (ván gỗ sẫm, hẹp, mòn bóng ở lối đi) · tường `meeting_books` (giá sách từ sàn tới trần, gáy sách đủ màu, một chiếc thang gỗ dựa vào giá), màu tường `#5a3b2a`.
- Cửa: tường dưới (10, 8) → `mt_street` (tới 11, 1), nhãn “Bach Dang Street”.
- Đồ đạc:
  - `meeting_counter` — quầy gỗ cũ, máy tính tiền bằng sắt, một con hạc giấy trắng nhỏ đậu trên quầy (rắn, trang trí), (13.8, 3.4), 3.4 × 0.9.
  - `meeting_papershelf` — giá giấy màu: từng xấp giấy đỏ, vàng, xanh…; một ngăn trống có nhãn “WHITE CRANE PAPER” và mẩu giấy “No White Crane paper today. Sorry!” (rắn). **Bấm được** (`mt_shelf`), (4.6, 1.6), 2.6 × 1.0. (Hạ xuống y 1.6 để nóc giá không bị thanh trên che.)
  - `meeting_orderstand` — giá gỗ nhỏ cạnh cửa, trên đó cuốn sổ buộc dây “ORDER BOOK” (rắn). **Bấm được** (`mt_orderbook`), (8.0, 6.6), 0.8 × 0.9.
  - `meeting_bookpile` (2.4, 5.8), 1.2 × 0.8 · `meeting_bookpile` (16.8, 6.2), 1.2 × 0.8 · `stool` (11.2, 3.8) · `plant` (18.4, 1.4).
- Người: ông Thanh (13.8, 2.4), **sau quầy** (phía trên quầy).

### `mt_lobby` — Town Hall Lobby / Sảnh Uỷ ban phường (trong nhà)
- Sàn `meeting_marble` (đá vân kem, vân xám mờ; một dải thảm đỏ chạy ngang từ cửa trái sang cửa phải ở y 4) · tường `meeting_hallwall` (tường vàng nhạt, cột trắng, đồng hồ tròn lớn, bảng tin gỗ), màu tường `#efe2b4`.
- Cửa: tường trái (0, 4) → `mt_street` (tới 18, 4), nhãn “Bach Dang Street” · tường trên (14, 0) → `mt_archive` (tới 10, 7), nhãn “Records Room” · tường phải (19, 4) → `mt_meeting` (tới 1, 4), nhãn “Meeting Room”.
- Đồ đạc:
  - `meeting_reception` — bàn tiếp đón gỗ sáng màu, biển nhỏ “RECEPTION” (rắn, trang trí), (4.4, 2.8), 3.2 × 0.9.
  - `meeting_visitorbook` — giá đọc sách nhỏ bên phải bàn tiếp đón, trên đó cuốn sổ khách mở sẵn và một cây bút (rắn). **Bấm được** (`mt_vbook`), (6.9, 2.8), 0.7 × 0.8.
  - `meeting_noticeboard` — bảng tin: tờ thông báo phiên họp và tờ nội quy (phẳng, trên tường). **Bấm được** (`mt_notice`, chỉ idle), (9.0, 0.7), 2.0 × 0.9.
  - `meeting_clock` — đồng hồ tròn lớn (phẳng, trên tường, trang trí), (11.8, 0.6), 0.9 × 0.8.
  - `bench` (17.6, 6.9), 2.0 × 0.6 · `plant` (1.4, 1.4) · `plant` (18.4, 1.4). Không đặt gì ở x 13–15 sát tường trên (cửa phòng lưu trữ), và ở y 3.5–4.5 sát hai tường trái, phải (hai cửa).
- Người: cô Ngọc (4.4, 1.8), **sau bàn tiếp đón** · (chương 3) ông Quách (11.0, 2.6), dưới đồng hồ · (chương 3–4) Vy (16.0, 6.6), bên trái ghế dài · (chương 3–4) Phong (8.8, 5.6) · (chương 4) Lan (6.2, 5.6) · bác Long (12.4, 5.0) · anh Tuấn (2.8, 6.2) · chị Thu Hà (10.6, 6.8) · Nam (13.8, 6.6).

### `mt_archive` — Records Room / Phòng lưu trữ (trong nhà)
- Sàn `meeting_lino` (vải sơn ô vuông xanh xám, bạc màu) · tường `meeting_files` (tủ hồ sơ sắt xám, giá hộp hồ sơ dán nhãn, một ô cửa sổ nhỏ trên cao), màu tường `#c9ccc4`.
- Cửa: tường dưới (10, 8) → `mt_lobby` (tới 14, 1), nhãn “Lobby”.
- Đồ đạc:
  - `meeting_filetable` — bàn dài, trên đó tập hồ sơ bìa xanh dày “QUACH PHAT COMPANY — PLAN” mở sẵn và tấm bản đồ phố Bạch Đằng (rắn). **Bấm được** (`mt_file`), (9.4, 3.6), 4.4 × 1.2.
  - `meeting_oldphoto` — ảnh đen trắng phóng to trong khung: phố Bạch Đằng năm mươi năm trước, một cô gái trẻ đứng trước tiệm bánh (phẳng, trên tường). **Bấm được** (`mt_oldphoto`, chỉ idle), (4.2, 0.7), 1.6 × 0.9.
  - `meeting_filecab` — tủ hồ sơ sắt xám bốn ngăn (rắn, trang trí), (1.8, 1.4) và (16.8, 1.4), 1.2 × 0.8.
  - `meeting_filebox` — hộp hồ sơ bìa nâu dán nhãn “RECORDS” (rắn, trang trí), (2.8, 6.6) và (17.0, 6.6), 1.0 × 0.8.
  - `chair` (9.4, 4.8).
  - (Không dùng `cabinet`/`box` dùng chung: trên ảnh chụp chúng là tủ cúp kính và thùng “OLD CLOTHES”, không hợp phòng lưu trữ.)
- Người (chương 3): bác Long (13.4, 4.8), bên phải bàn.

### `mt_meeting` — Meeting Room / Phòng họp (trong nhà)
- Sàn `meeting_bluecarpet` (thảm xanh dương đậm, viền vàng mảnh quanh mép) · tường `meeting_panel` (nửa dưới ốp gỗ nâu ấm, nửa trên màu kem, hai bên rèm nhung đỏ đô, giữa là màn chiếu trắng), màu tường `#e8dcc0`.
- Cửa: tường trái (0, 4) → `mt_lobby` (tới 18, 4), nhãn “Lobby”.
- Đồ đạc:
  - `meeting_longtable` — bàn họp dài phủ khăn xanh, micro nhỏ, chai nước, tập giấy (rắn, trang trí), (10.4, 3.8), 9.0 × 1.4.
  - `meeting_screen` — màn chiếu trắng (phẳng, trên tường, trang trí), (10.4, 0.6), 3.0 × 0.8.
  - `chair` dọc hai bên bàn (trang trí): phía trên (7.0, 2.7), (13.8, 2.7); phía dưới (6.6, 5.0), (8.8, 5.0), (12.0, 5.0), (14.2, 5.0) · `plant` (1.4, 1.4) · `plant` (18.4, 1.4) · `plant` (18.4, 7.2).
- Người (chương 4): bà Diệp (10.4, 2.2), đầu bàn phía trên · ông Quách (12.6, 2.3) · bà Hạnh (7.6, 5.8) · bác Tư (10.0, 5.8) · bà Năm (13.0, 5.8). (Người đứng phía trên hoặc phía dưới bàn, không đứng trong bàn: bàn trải x 5.9–14.9, y 3.1–4.5.)

### Đồ đạc và kiểu mới vụ này tự vẽ (`art.js`)
Đồ: `meeting_board`, `meeting_pin_card`, `meeting_pin_luc`, `meeting_pin_tv`, `meeting_pin_cranes`, `meeting_cranebox`, `meeting_pin_photos`, `meeting_step`, `meeting_stepcrane`, `meeting_menu`, `meeting_forsale`, `meeting_boxes`, `meeting_signpost`, `meeting_counter`, `meeting_papershelf`, `meeting_orderstand`, `meeting_bookpile`, `meeting_reception`, `meeting_visitorbook`, `meeting_noticeboard`, `meeting_clock`, `meeting_filetable`, `meeting_filecab`, `meeting_filebox`, `meeting_oldphoto`, `meeting_longtable`, `meeting_screen`, và `meeting_crane` (con hạc nhỏ màu kem, chỉ dùng trong phim mở đầu).
Kiểu: sàn `meeting_homefloor`, `meeting_pavement`, `meeting_oldboards`, `meeting_marble`, `meeting_lino`, `meeting_bluecarpet`; tường `meeting_homewall`, `meeting_books`, `meeting_hallwall`, `meeting_files`, `meeting_panel`; xung quanh `meeting_street`.
Hình manh mối (`TT.art.clues`): 15 hình theo mã manh mối (mục 8); thêm hai hình cho thử thách: `mt_menu_art` (tấm bảng giá của anh Tuấn cạnh chữ A của con hạc) và `mt_board_art` (không bắt buộc). Chi tiết ở mục 17.

---

## 4. Phim mở đầu (`C.opening`)

- room `mt_street` · when `['Saturday, 7:30 a.m.', 'Thứ Bảy, 7 giờ 30 sáng']` · light 0.7 (sáng sớm, trời xám, mưa lâm râm).
- cast: `culprit { x: 0.8, y: 4.6, dir: 'right', hidden: true }` (bóng đen bình thường: một người mặc áo mưa dài có mũ trùm) · `lan { x: 7.0, y: 1.8, dir: 'down', hidden: true }` (trước cửa tiệm bánh).
- items: `crane { prop: 'meeting_crane', x: 0.8, y: 4.6, w: 0.5, h: 0.4, hidden: true }` (cái bóng cầm theo; đặt xuống đúng chỗ thing `mt_step`).

| # | Bước | Chữ (EN / VI) |
|---|---|---|
| 1 | sfx `tense` | |
| 2 | line | Saturday morning, half past seven. It’s raining a little, and Bach Dang Street is very quiet. / Sáng thứ Bảy, bảy giờ rưỡi. Trời mưa lâm râm, phố Bạch Đằng còn rất vắng. |
| 3 | sfx `steps`; show culprit; take culprit crane; walk culprit → (6, 4.6), (10.8, 2.2), 2.6 | |
| 4 | line | Someone in a long raincoat stops at the old bookshop. It’s closed. / Có ai đó mặc áo mưa dài dừng lại trước hiệu sách cũ. Hiệu sách còn đóng cửa. |
| 5 | face culprit `up`; wait 0.5 | |
| 6 | line | The figure writes something in a small book at the door. / Cái bóng viết gì đó vào một cuốn sổ nhỏ treo ở cửa. |
| 7 | walk culprit → (7, 3.2), (3.6, 2.2), 2.6; face culprit `up` | |
| 8 | put crane (3.5, 1.3) | |
| 9 | line | At the detective’s door, the figure puts down a paper crane… / Trước cửa nhà thám tử, cái bóng đặt xuống một con hạc giấy… |
| 10 | walk culprit → (3.6, 4.6), (0.6, 4.6), 2.6; hide culprit | |
| 11 | *(đã bỏ: phim dài quá 50 giây)* | |
| 12 | light 0.2 | |
| 13 | line | Ten past eight. Lan runs to her neighbour’s house with the newspaper. / Tám giờ mười. Lan chạy sang nhà hàng xóm, tay cầm tờ báo. |
| 14 | show lan; walk lan → (5.6, 2.6), (4.2, 2.2), 2.4; face lan `up` | |
| 15 | line | There’s a paper crane on the step! What does it say? / Trên bậc cửa có một con hạc giấy! Trên đó viết gì vậy? |
| 16 | wait 0.5; clear | |

Không câu nào chứa tên người gấp hạc (kiểm tra chuỗi “vy”: không có; chú ý không viết các từ có chứa “vy” như *heavy*). Bản đầu dài 57 giây nên đã rút câu 11 và cho cái bóng đi nhanh hơn (tốc độ 2.6, chờ 0.5); giờ dài khoảng 48 giây.
Phim cho trẻ tinh mắt thấy hai điều công bằng: người đặt hạc **viết vào cuốn sổ ở cửa hiệu sách** trước khi đặt hạc (chính là dòng đặt giấy trong sổ đặt hàng), và đó là một người mặc áo mưa dài trùm kín, không thấy mặt.
Lưu ý dựng: bậc cửa là đồ của phòng; thing `mt_step` chỉ vẽ con hạc trên bậc cửa. Để phim không vẽ sẵn con hạc trước khi nó được đặt xuống, thing `mt_step` có điều kiện `when: ['flag:mt_intro', '!clue:mt_crane7']` (cờ đặt ở cuối phần mở đầu; con hạc biến mất khi bạn đã cầm nó), giống cách Vụ 7 cho `fm_page` chỉ hiện sau một nhịp.

---

## 5. Mở đầu (`C.intro`) — ở `mt_home`

1. nar: Sáng thứ Bảy, 8 giờ 10. Bạn đang ăn sáng thì nghe tiếng gõ cửa dồn dập. Là Lan, nhà Lan ở ngay cạnh nhà bạn. Tay Lan cầm tờ Báo Phố Bạch Đằng số mới.
2. say lan: **Detective! Look at the newspaper! The town hall meeting is today, at four o’clock!** / Thám tử! Cậu xem báo này! Hôm nay Uỷ ban họp, lúc bốn giờ!
3. vocab `meeting`, `town_hall`
4. doc `mt_notice`
5. vocab `committee`, `shopping_centre`
6. say lan: **And Mum and Dad are closing the bakery. There’s a sign on the door: FOR SALE.** / Còn bố mẹ tớ thì đóng cửa tiệm bánh rồi. Trên cửa có tấm biển: BÁN TIỆM.
7. nar: Lan cố cười mà mắt đỏ hoe. Tiệm bánh năm mươi năm của bà Hạnh, sau bao nhiêu tin đồn và lời chê bịa đặt, giờ thật sự sắp bị bán.
8. **mcq `mt_q_notice`** (words: meeting, town_hall, committee)
   Q: When is the meeting?
   - ✔ This afternoon, at four o’clock, at the town hall.
   - ✘ This morning, at eight o’clock, at the bakery. — *Tám giờ mười sáng là lúc Lan chạy sang nhà bạn. Tờ thông báo ghi “Saturday, 4:00 p.m., in the meeting room of the Town Hall”: bốn giờ chiều nay, ở Uỷ ban.*
   - ✘ On Sunday, at the cinema. — *Cuộc họp không ở rạp chiếu phim. Tờ thông báo ghi thứ Bảy (hôm nay), 4 giờ chiều, ở Uỷ ban.*
9. say me: **Then we have one afternoon. Let’s look at my investigation board.** / Vậy là mình chỉ có một buổi chiều. Cùng xem Bảng điều tra của tớ nào.
10. say lan: **Wait. There’s something on your step. A paper crane!** / Khoan. Có cái gì trên bậc cửa nhà cậu kìa. Một con hạc giấy!
11. flag `mt_intro`

---

## 6. Các thứ trong thế giới và các nhịp (beat)

Ký hiệu: **say** người: EN / VI · **nar** lời dẫn · **vocab** · **lesson** · **stmt** lời khai · **clue** manh mối · **doc** tài liệu · **flag**.
Bạn bè đi cùng (Lan, Phong) nói được ở mọi phòng dù không đứng ở đó, như các vụ trước.

### 6.1. Chương 1 — `mt_home` và `mt_street`

#### `mt_step` — prop `meeting_stepcrane`, nhãn “Bậc cửa nhà bạn” (3.5, 1.3, 1.0 × 0.6), phòng `mt_street`, thing when `['flag:mt_intro', '!clue:mt_crane7']`
**Beat `mt_step_look`** — when `['ch=1']`
1. nar: Trên bậc cửa nhà bạn có một con hạc giấy. Nó hơi to hơn những con trước, giấy dày hơn và ngả màu kem. Trên cánh hạc có mấy chữ in hoa viết bằng mực xanh.
2. say me: **There are words on it: “TODAY · 4 P.M. · TOWN HALL”.** / Trên đó có chữ: “HÔM NAY · 4 GIỜ CHIỀU · UỶ BAN”.
3. vocab `paper_crane`, `capital_letter`
4. say lan: **The seventh crane! And it knows about the meeting!** / Con hạc thứ bảy! Mà nó còn biết cả chuyện cuộc họp!
5. **mcq `mt_q_crane7`** (words: paper_crane, capital_letter)
   Q: Read the words on the crane. What do they tell the detective?
   - ✔ Come to the town hall at four o’clock today.
   - ✘ Buy some cakes at the bakery today. — *Tiệm bánh đang đóng cửa. Con hạc ghi “TODAY · 4 P.M. · TOWN HALL”: hôm nay, 4 giờ chiều, ở Uỷ ban.*
   - ✘ Watch TV at four o’clock. — *Con hạc không nói gì về TV. “TOWN HALL” là Uỷ ban, nơi có phiên họp lúc 4 giờ.*
6. clue `mt_crane7`
7. nar: Sáu con hạc trước ghép thành một câu: SAVE THE OLD SHOPS ON BACH DANG STREET. Con hạc thứ bảy không thêm chữ nào vào câu ấy. Nó chỉ nhắn: hôm nay, 4 giờ, Uỷ ban. Người gấp hạc muốn bạn có mặt ở phiên họp.
8. say lan: **Who folds these cranes, detective? And who puts this one here, this morning?** / Ai gấp những con hạc này hả thám tử? Và ai đặt con này ở đây, ngay sáng nay?
9. vocab `fold`
10. **write `mt_w_fold`** — Ghi vào sổ tay câu hỏi lớn của mùa. Viết câu: “Ai gấp những con hạc giấy?” (words: fold, paper_crane)
    model: **Who folds the paper cranes?**
    accepted:
    - `Who {folds|is folding} {the|these|all the|the white} {|paper }cranes{|, detective|, Lan}?`

idle: nar: Bậc cửa nhà bạn, nơi sáng nay có con hạc thứ bảy.

#### `mt_lan1` — npc `lan`, nhãn “Lan” (7.4, 4.6), phòng `mt_home`, thing when `['ch=1']`
**Beat `mt_lan1_talk`** — when `['ch=1']`
1. say lan: **At ten past eight I come to your house with the newspaper. There’s a paper crane on your step, so I tell you.** / Tám giờ mười tớ sang nhà cậu với tờ báo. Trên bậc cửa có một con hạc giấy, nên tớ bảo cậu.
2. stmt `lan_morning`
3. say lan: **Our bakery is fifty years old. Grandma makes cakes there every morning. But now there aren’t any customers.** / Tiệm bánh nhà tớ đã năm mươi năm. Sáng nào bà tớ cũng làm bánh ở đó. Nhưng giờ chẳng có khách nào.
4. vocab `customer`
5. **mcq nghe `mt_q_lan`** — listen: *Grandma makes cakes there every morning. But now there aren’t any customers.* (speaker lan; words: customer)
   Q: Nghe Lan nói. Bây giờ tiệm bánh thế nào?
   - ✔ Không có khách nào.
   - ✘ Rất đông khách. — *Lan nói “there aren’t any customers”: không có khách nào cả.*
   - ✘ Bà Hạnh không làm bánh nữa. — *Lan nói “Grandma makes cakes there every morning”: sáng nào bà cũng làm bánh. Chỉ là không có khách.*
6. say lan: **People say bad things about it: old cakes, dust, flies… It isn’t true!** / Người ta nói xấu tiệm tớ: bánh cũ, bụi bặm, ruồi bâu… Toàn chuyện không đúng!
7. say me: **I know, Lan. Somebody pays people to say those things. Let’s find the proof.** / Tớ biết mà, Lan. Có người trả tiền cho người khác nói những điều đó. Mình đi tìm bằng chứng nào.
8. say lan: **Can we stop the shopping centre, detective? Please?** / Mình ngăn được trung tâm thương mại không, thám tử? Đi mà?

idle: say lan: **Grandma always says: “Good bread needs time.” Our street needs time too.** / Bà tớ luôn nói: “Bánh ngon thì cần thời gian.” Phố tớ cũng cần thời gian.

#### `mt_pin_card` — prop `meeting_pin_card`, nhãn “Danh thiếp trên Bảng điều tra” (6.2, 0.8, 1.4 × 0.9), phòng `mt_home`
**Beat `mt_pin_card_look`** — when `['ch=1']`
1. nar: Bạn đứng trước Bảng điều tra. Ảnh, giấy tờ, những sợi chỉ đỏ… Mọi vụ án của mùa này đều ở đây. Góc trái là vụ nhà hàng Bếp nhà Tư.
2. vocab `board`
3. lesson `mt_l_there`
4. nar: Ở đó ghim một tấm danh thiếp nhỏ. Bạn nhớ hẻm sau hiệu sách phố Nguyễn Du: người đàn ông đội mũ đen chạy thoát, còn Phong nhặt được tấm thiếp hắn đánh rơi.
5. vocab `business_card`, `assistant`
6. say me: **I can make a copy of the card for the meeting.** / Tớ có thể làm một bản sao tấm thiếp để mang tới cuộc họp.
7. vocab `copy`
8. **mcq ảnh `mt_q_card`** — art: `mt_card` (words: business_card, assistant, copy)
   Q: Read the copy of the card. Who is Khang?
   - ✔ He is an assistant at Quach Phat Company.
   - ✘ He is a chef at Tu’s Kitchen. — *Đầu bếp của nhà hàng là bác Tư. Tấm thiếp ghi QUACH PHAT COMPANY · Khang · Assistant: Khang là trợ lý của Công ty Quách Phát.*
   - ✘ He is a reporter at Bach Dang Street News. — *Phóng viên là chị Thu Hà. Tấm thiếp ghi Khang là “Assistant” (trợ lý) của Công ty Quách Phát.*
9. clue `mt_card`
10. **fill `mt_fill_there`** — `There ___ three red strings on the board.` · đáp án `are` · lựa chọn is / are / am (words: board)
    why: *“strings” (những sợi chỉ) là số nhiều, nên dùng “There are”. “There is” đi với một thứ (số ít) hoặc thứ không đếm được; “am” chỉ đi với “I”.*

idle: nar: Tấm danh thiếp của Khang, ghim dưới ảnh nhà hàng Bếp nhà Tư.

#### `mt_pin_luc` — prop `meeting_pin_luc`, nhãn “Lời khai của Lực trên bảng” (8.4, 0.8, 1.4 × 0.9), phòng `mt_home`
**Beat `mt_pin_luc_look`** — when `['ch=1', 'beat:mt_pin_card_look']`
1. nar: Bên phải là vụ chợ Tết. Tờ giấy kẻ dòng ghi lại lời khai của Lực, cậu phụ bán hàng của bà Năm, hôm hai ngày trước Tết.
2. say me: **Luc says: “Khang pays me money. He says: make trouble for the shops that don’t want to go.”** / Lực khai: “Anh Khang trả tiền cho em. Anh ấy bảo: gây chuyện ở các sạp không chịu dọn đi.”
3. vocab `pay`, `trouble`
4. **mcq `mt_q_luc`** (words: pay, trouble)
   Q: Why does Khang pay Luc?
   - ✔ To make trouble for the shops that don’t want to go.
   - ✘ To sell banh chung for Mrs. Nam. — *Lực có phụ bà Năm bán hàng, nhưng tiền của Khang là để Lực gây chuyện (make trouble) ở các sạp không chịu dọn đi.*
   - ✘ To help the old shops. — *Ngược lại! Khang trả tiền để Lực gây chuyện cho các cửa hàng cũ, để họ sợ mà dọn đi.*
5. clue `mt_luc`
6. **order `mt_ord_luc`** — Xếp lại: “Khang trả tiền cho Lực để gây chuyện.” → **Khang pays Luc to make trouble.** (extra: `pay`; words: pay, trouble)
   *(Từ thừa “pay” để trẻ nhớ: Khang là “he”, nên động từ thêm -s: pays.)*

idle: nar: Lời khai của Lực, ghim dưới ảnh chợ Tết.

#### `mt_pin_tv` — prop `meeting_pin_tv`, nhãn “Lịch phát sóng trên bảng” (10.6, 0.8, 1.4 × 0.9), phòng `mt_home`
**Beat `mt_pin_tv_look`** — when `['ch=1', 'beat:mt_pin_luc_look']`
1. nar: Tiếp theo là vụ rạp Sao Mai: tờ lịch phát sóng thật của tối thứ Sáu hôm ấy, chị Thu Hà đưa cho bạn.
2. vocab `schedule`, `alibi`
3. say me: **Khang’s alibi: “At 8:00 on Friday evening, I’m at home. I’m watching the football on Sport TV.” But the match is off because of the rain!** / Chứng cứ ngoại phạm của Khang: “8 giờ tối thứ Sáu, tôi ở nhà. Tôi đang xem bóng đá trên Sport TV.” Nhưng trận đấu bị hoãn vì mưa!
4. doc `mt_tvdoc`
5. **read `mt_read_tv`** — doc `mt_tvdoc` (words: schedule, alibi)
   - `mt_rt1` What’s on Sport TV at eight o’clock?
     - ✔ swimming
     - ✘ the football match, live — *Dòng bóng đá ghi “OFF: heavy rain in Nam Dinh. No match tonight.”: trận đấu bị hoãn, tối đó không có trận nào.*
     - ✘ Robot Max — *Robot Max chiếu trên Kids TV lúc 7:00. Lúc 8:00 Sport TV chiếu bơi lội (Swimming).*
   - `mt_rt2` Why is the football off?
     - ✔ because of the heavy rain in Nam Dinh
     - ✘ because the players are ill — *Lịch không nói gì về cầu thủ. Lịch ghi “OFF: heavy rain in Nam Dinh”: vì mưa to ở Nam Định.*
     - ✘ because the cinema is closed — *Rạp đóng cửa tối thứ Sáu thì không liên quan tới trận bóng trên TV. Trận đấu bị hoãn vì mưa to ở Nam Định.*
6. clue `mt_schedule`
7. **write `mt_w_alibi`** — Ghi vào sổ tay. Viết câu: “Chứng cứ ngoại phạm của Khang là sai.” (words: alibi)
   model: **Khang’s alibi is false.**
   accepted:
   - `{Khang’s|His} alibi {is false|is not true|is wrong|isn’t true|is a lie}{|, Lan}.`
   - `{Lan, |}{Khang’s|his} alibi {is false|is not true|is wrong|isn’t true|is a lie}.`
   - `{Khang’s|His} alibi isn’t true{| , Lan}.`

idle: nar: Lịch phát sóng thật của tối thứ Sáu, ghim dưới ảnh rạp Sao Mai.

#### `mt_pin_cranes` — prop `meeting_pin_cranes`, nhãn “Hộp hạc giấy trên bảng” (13.2, 0.7, 2.0 × 0.7), phòng `mt_home`, thing when `['!beat:mt_pin_cranes_look']`
**Beat `mt_pin_cranes_look`** — when `['ch=1', 'beat:mt_step_look']`
1. nar: Góc phải của bảng là chiếc hộp giấy trong đựng sáu con hạc, xếp thành một hàng: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET. Bạn đặt con hạc thứ bảy bên cạnh, rồi cẩn thận kẹp cả bảy con vào sổ tay để mang theo.
2. say lan: **Seven cranes. All the words are in blue ink, and all the letters are capital letters.** / Bảy con hạc. Chữ nào cũng viết bằng mực xanh, và toàn là chữ in hoa.
3. vocab `ink`, `paper`
4. nar: Bạn soi thật kỹ từng chữ. Trên mọi con hạc, chữ A không có gạch ngang ở giữa. Thay vào đó là một dấu chấm nhỏ. SAVE, BACH, DANG… và cả TODAY, HALL trên con hạc thứ bảy.
5. vocab `handwriting`, `dot`
6. **mcq ảnh `mt_q_dot`** — art: `mt_cranes` (words: handwriting, dot)
   Q: Look at the letter A on the cranes. What is special about it?
   - ✔ The A has a dot in the middle, not a line.
   - ✘ The A is red. — *Mọi chữ trên hạc đều viết bằng mực xanh. Điều đặc biệt là chữ A có một dấu chấm ở giữa, không có gạch ngang.*
   - ✘ There isn’t any letter A on the cranes. — *Có chứ: SAVE, BACH, DANG, TODAY, HALL đều có chữ A. Và chữ A nào cũng có một dấu chấm nhỏ ở giữa.*
7. clue `mt_cranes`
8. nar: Nét chữ ấy là của một người. Ai viết chữ A có chấm như thế, người đó gấp những con hạc.

idle: nar: Chiếc hộp hạc giấy trên Bảng điều tra: sáu con hạc trắng xếp thành một hàng.

#### `mt_pin_photos` — prop `meeting_pin_photos`, nhãn “Bốn tấm ảnh của Phong” (13.2, 1.15, 2.0 × 0.3), phòng `mt_home`, thing when `['beat:mt_phong_four']`
idle: nar: Bốn tấm ảnh Phong ghim dưới chiếc hộp hạc: anh Tuấn, chị Thu Hà, Nam và Vy. Chiếc hộp giờ đã trống, bảy con hạc nằm trong sổ tay của bạn.

#### `mt_phong1` — npc `phong`, nhãn “Phong” (13.4, 4.6), phòng `mt_home`, thing when `['ch=1', 'beat:mt_pin_cranes_look']`
**Beat `mt_phong_four`** — when `['ch=1']`
1. nar: Phong chạy ào vào, thở hổn hển, tay cầm bốn tấm ảnh.
2. say phong: **Detective! The meeting is today! The Xu Dong Detective Team is working today!** / Thám tử! Hôm nay họp rồi! Đội thám tử Xứ Đông hôm nay vào việc!
3. say phong: **And I have a list. Four people can fold the cranes: Tuan, Thu Ha, Nam and Vy!** / Mà tớ có một danh sách. Bốn người có thể gấp hạc: anh Tuấn, chị Thu Hà, Nam và Vy!
4. nar: Phong ghim bốn tấm ảnh lên Bảng điều tra, ngay dưới hộp hạc giấy.
5. doc `mt_list`
6. **read `mt_read_list`** — doc `mt_list`
   - `mt_rl1` Why is Tuan on Phong’s list?
     - ✔ He folds white cake boxes every day.
     - ✘ He has a blue pen. — *Người có bút mực xanh trong danh sách là chị Thu Hà. Phong nghĩ tới anh Tuấn vì ngày nào anh cũng gấp hộp bánh bằng bìa trắng.*
     - ✘ He takes photos of the cranes. — *Người hay chụp ảnh là Nam (và chị Thu Hà). Phong ghi anh Tuấn “folds white cake boxes every day”.*
   - `mt_rl2` What does Thu Ha always do?
     - ✔ She takes photos of the cranes.
     - ✘ She folds paper. — *Danh sách ghi người “always folds paper” là Vy. Chị Thu Hà “always takes photos of the cranes”.*
     - ✘ She goes to the robot club. — *Người đi câu lạc bộ rô-bốt là Nam.*
7. say me: **Phong, a list is good. But we need proof. Where is each person when a crane appears?** / Phong, có danh sách là tốt. Nhưng mình cần bằng chứng. Mỗi người ở đâu khi một con hạc xuất hiện?
8. vocab `proof`
9. say phong: **OK, OK. Proof first. I know, I know!** / Thôi được, thôi được. Bằng chứng trước đã. Tớ biết rồi, tớ biết rồi!
10. **order `mt_ord_where`** — Xếp lại câu hỏi của bạn: “Mọi người ở đâu khi những con hạc xuất hiện?” → **Where is everybody when the cranes appear?** (extra: `what`)

idle: say phong: **Four photos, four names. And one of them folds the cranes!** / Bốn tấm ảnh, bốn cái tên. Và một trong số đó gấp hạc!

#### `mt_desk` — prop `desk`, nhãn “Bàn học của bạn” (16.6, 2.2, 2.4 × 1.0), phòng `mt_home`
idle: nar: Bàn học của bạn: sổ tay thám tử, kính lúp, và tờ Báo Phố Bạch Đằng số 6 với dòng chữ “No Match on Friday!”.

### 6.2. Chương 2 — `mt_street` và `mt_bookshop`

#### `mt_tuan` — npc `tuan`, nhãn “Anh Tuấn” (7.2, 3.0), phòng `mt_street`, thing when `['ch=2']`
**Beat `mt_tuan_talk`** — when `['ch=2']`
1. nar: Trước tiệm bánh đóng cửa, anh Tuấn đang gấp những tấm bìa trắng thành hộp đựng bánh, xếp thành chồng cao. Trên cửa cuốn treo tấm biển “FOR SALE”.
2. say tuan: **Hi, detective. I’m folding cake boxes. Grandma wants to give cakes to everybody at the meeting.** / Chào em, thám tử. Anh đang gấp hộp bánh. Bà muốn mang bánh tặng mọi người ở cuộc họp.
3. say tuan: **I always fold the boxes. I can fold a box in ten seconds!** / Lúc nào anh cũng là người gấp hộp. Anh gấp một cái hộp mất mười giây thôi!
4. say phong: **He folds white paper very fast… Suspect number one!** / Anh ấy gấp giấy trắng nhanh thế… Nghi phạm số một!
5. say me: **Tuan, think about the teddy bear day at the fun park. Where are you that Saturday?** / Anh Tuấn, anh nhớ lại hôm con gấu bông ở khu vui chơi nhé. Thứ Bảy hôm ấy anh ở đâu ạ?
6. say tuan: **That Saturday? Here, at the bakery, all day. I usually help on Sundays, but that day I’m here from seven to six. Ask Grandma.** / Thứ Bảy hôm ấy à? Ở đây, ở tiệm bánh, cả ngày. Anh thường phụ tiệm vào Chủ nhật, nhưng hôm đó anh ở đây từ bảy giờ sáng tới sáu giờ chiều. Em hỏi bà đi.
7. stmt `tuan_bakery`
8. **mcq nghe `mt_q_tuan`** — listen: *That Saturday? Here, at the bakery, all day. Ask Grandma.* (speaker tuan)
   Q: Nghe anh Tuấn. Hôm khu vui chơi, anh ở đâu?
   - ✔ Ở tiệm bánh, cả ngày.
   - ✘ Ở khu vui chơi, cạnh gian ném lon. — *Anh nói “Here, at the bakery, all day”: ở đây, ở tiệm bánh, cả ngày.*
   - ✘ Ở bệnh viện. — *Anh Tuấn không nhắc gì tới bệnh viện. Anh ở tiệm bánh cả ngày, và bảo hỏi bà Hạnh.*
9. lesson `mt_l_present`
10. vocab `always`, `never`
11. **fill `mt_fill_always`** — `Tuan ___ folds the cake boxes. He does it every day.` · đáp án `always` · lựa chọn always / never / sometimes (words: always, never)
    why: *“He does it every day” (ngày nào anh cũng làm) nên dùng “always” (luôn luôn). “never” là không bao giờ; “sometimes” là thỉnh thoảng.*

idle: say tuan: **Ten seconds! Do you want to see? One, two, three…** / Mười giây! Em muốn xem không? Một, hai, ba…

#### `mt_menu` — prop `meeting_menu`, nhãn “Bảng giá của tiệm bánh” (5.4, 1.5, 1.0 × 0.8), phòng `mt_street`
**Beat `mt_menu_look`** — when `['ch=2', 'beat:mt_tuan_talk']`
1. nar: Cạnh cửa tiệm là tấm bảng giá anh Tuấn viết bằng phấn xanh, toàn chữ in hoa: “HANH’S BAKERY · CAKES 5,000 · BREAD 3,000 · CLOSED TODAY”.
2. say phong: **Blue capital letters! Like the cranes!** / Chữ in hoa màu xanh! Giống trên mấy con hạc!
3. nar: Bạn lấy bảy con hạc trong sổ tay ra so. Chữ A trong HANH’S, CAKES, BREAD, TODAY của anh Tuấn đều có một gạch ngang thẳng tắp ở giữa. Không có chấm nào.
4. **mcq ảnh `mt_q_menu`** — art: `mt_menu_art` (words: capital_letter, handwriting)
   Q: Look at Tuan’s board and the cranes. What is different?
   - ✔ On Tuan’s board, the A has a line, not a dot.
   - ✘ Tuan’s letters aren’t capital letters. — *Anh Tuấn cũng viết chữ in hoa. Điều khác là chữ A của anh có gạch ngang, còn chữ A trên hạc có dấu chấm.*
   - ✘ Tuan writes in red. — *Anh Tuấn viết bằng phấn xanh, gần giống màu mực trên hạc. Khác nhau ở chữ A: có gạch ngang chứ không có chấm.*
5. say phong: **Hmm. Tuan’s A isn’t the crane A.** / Hừm. Chữ A của anh Tuấn không phải chữ A trên hạc.

idle: nar: Tấm bảng giá viết phấn xanh: “HANH’S BAKERY · CAKES 5,000 · BREAD 3,000 · CLOSED TODAY”.

#### `mt_hanh` — npc `hanh`, nhãn “Bà Hạnh” (4.4, 2.8), phòng `mt_street`, thing when `['ch=2']`
**Beat `mt_hanh_talk`** — when `['ch=2', 'beat:mt_tuan_talk']`
1. nar: Bà Hạnh ngồi trên chiếc ghế đẩu nhỏ trước cửa tiệm, tay khẽ vuốt cánh cửa gỗ cũ.
2. say hanh: **Fifty years, children. From Tuesday to Sunday, I open this door at six every morning. Today, it’s closed.** / Năm mươi năm rồi, các cháu ạ. Từ thứ Ba đến Chủ nhật, sáng nào bà cũng mở cánh cửa này lúc sáu giờ. Hôm nay, nó đóng.
3. say hanh: **Tuan? Yes, on that Saturday he’s here all day. Look at my helpers’ book.** / Tuấn à? Ừ, thứ Bảy hôm ấy nó ở đây cả ngày. Cháu xem sổ phụ việc của bà này.
4. doc `mt_workbook`
5. **read `mt_read_work`** — doc `mt_workbook`
   - `mt_rw1` Where is Tuan on Saturday, from 7:00 a.m. to 6:00 p.m.?
     - ✔ at the bakery
     - ✘ at the fun park — *Người đi khu vui chơi hôm ấy là Lan (cùng lớp). Sổ ghi anh Tuấn phụ tiệm từ 7:00 tới 6:00 chiều.*
     - ✘ at the museum — *Sổ không nhắc tới bảo tàng. Thứ Bảy ấy anh Tuấn ở tiệm bánh cả ngày.*
   - `mt_rw2` Where is Lan on that Saturday?
     - ✔ at the fun park with her class
     - ✘ at the bakery — *Bà ghi “Lan is at the fun park with her class”: Lan đi khu vui chơi cùng lớp.*
     - ✘ at the cinema — *Sổ ghi Lan ở khu vui chơi với lớp, không phải rạp chiếu phim.*
6. clue `mt_worklist`
7. say hanh: **We should keep this bakery. But there aren’t any customers now. What can we do?** / Nhà mình nên giữ tiệm bánh này. Nhưng giờ chẳng còn khách nào. Biết làm sao đây?
8. lesson `mt_l_should`
9. say me: **You shouldn’t be sad, Grandma. We have some proof, and we’re looking for more.** / Bà đừng buồn ạ. Chúng cháu có một vài bằng chứng rồi, và đang tìm thêm.
10. **fill `mt_fill_any`** — `There aren’t ___ customers at the bakery now.` · đáp án `any` · lựa chọn some / any / a (words: customer)
    why: *Câu phủ định (aren’t) thì dùng “any”: There aren’t any customers. “some” dùng trong câu khẳng định; “a” chỉ đi với một thứ số ít, không đi với “customers”.*

idle: say hanh: **Tuan’s boxes are for the meeting. Every box has a cake in it.** / Mấy cái hộp của Tuấn là để mang tới cuộc họp. Hộp nào cũng có một chiếc bánh.

#### `mt_forsale` — prop `meeting_forsale`, nhãn “Biển FOR SALE” (7.6, 0.7, 1.0 × 0.7), phòng `mt_street`
idle: nar: Tấm biển “FOR SALE” (bán tiệm) treo lệch trên cửa cuốn tiệm bánh. Có ai đó đã vẽ một trái tim nhỏ bằng phấn ở góc biển.

#### `mt_thuha` — npc `thuha`, nhãn “Chị Thu Hà” (12.4, 3.6), phòng `mt_street`, thing when `['ch=2']`
**Beat `mt_thuha_talk`** — when `['ch=2']`
1. nar: Chị Thu Hà đang chụp ảnh dãy cửa hàng cũ. Cuốn sổ phóng viên kẹp dưới tay, cây bút mực xanh cài trên túi áo.
2. say thuha: **Hello, detective! I’m writing a story for today’s meeting: “The Old Shops of Bach Dang Street”.** / Chào em, thám tử! Chị đang viết bài cho cuộc họp hôm nay: “Những cửa hàng cũ trên phố Bạch Đằng”.
3. say phong: **A blue pen… and she always takes photos of the cranes. Suspect number two!** / Bút mực xanh… mà lúc nào chị ấy cũng chụp ảnh hạc giấy. Nghi phạm số hai!
4. say thuha: **I can hear you, Phong! Yes, I love the cranes. They’re a good story. But I don’t fold them.** / Chị nghe thấy đấy, Phong! Ừ, chị mê những con hạc. Chúng là đề tài hay. Nhưng chị không gấp chúng.
5. say me: **Thu Ha, think about the museum day, when we find the crane SHOPS. Where are you?** / Chị Thu Hà, chị nhớ lại hôm đi bảo tàng, lúc tụi em tìm thấy con hạc SHOPS nhé. Lúc ấy chị ở đâu ạ?
6. say thuha: **At the hospital, all morning. I’m interviewing a doctor. I get to the museum at ten to one. Look, here’s my visitor card from the hospital.** / Ở bệnh viện, cả buổi sáng. Chị phỏng vấn một bác sĩ. Một giờ kém mười chị mới tới bảo tàng. Đây, thẻ khách của bệnh viện đây.
7. stmt `thuha_hosp`
8. vocab `hospital`, `visitor`
9. **mcq ảnh `mt_q_pass`** — art: `mt_pass` (words: hospital, visitor)
   Q: Read Thu Ha’s visitor card. When does she leave the hospital?
   - ✔ At 12:40.
   - ✘ At 9:00. — *9:00 là giờ chị VÀO bệnh viện (IN: 9:00). Giờ chị ra là OUT: 12:40.*
   - ✘ At 12:30. — *12:30 là lúc tìm thấy con hạc SHOPS ở bảo tàng. Lúc ấy chị vẫn ở bệnh viện, tới 12:40 mới ra.*
10. clue `mt_pass`
11. nar: Con hạc SHOPS được tìm thấy ở bảo tàng lúc 12 giờ 30. Lúc ấy chị Thu Hà vẫn còn ở bệnh viện. Còn ở rạp Sao Mai, chị tới lúc 9 giờ 15, sau khi con hạc BACH DANG STREET đã nằm trong sổ tay của bạn.
12. nar: Chị Thu Hà mở sổ cho bạn xem trang bài viết. Tiêu đề viết tay bằng mực xanh: “THE OLD SHOPS OF BACH DANG STREET”. Chữ A trong DANG có một gạch ngang rõ ràng.
13. **order `mt_ord_thuha`** — Xếp lại: “Lúc mười hai giờ rưỡi, chị Thu Hà đang ở bệnh viện.” → **At half past twelve Thu Ha is at the hospital.** (also: *Thu Ha is at the hospital at half past twelve.*; words: hospital)
14. say thuha: **And the little crane on my draft in the library? Somebody draws it there. Not me!** / Còn con hạc nhỏ trên bản nháp của chị ở thư viện ấy à? Ai đó vẽ vào đấy. Không phải chị!

idle: say thuha: **Every old shop has a story. I want to write all of them.** / Cửa hàng cũ nào cũng có một câu chuyện. Chị muốn viết hết.

#### `mt_nam` — npc `nam`, nhãn “Nam” (9.8, 5.4), phòng `mt_street`, thing when `['ch=2']`
**Beat `mt_nam_talk`** — when `['ch=2']`
1. nar: Nam đang ngồi xổm chụp tấm biển FOR SALE, máy ảnh của lớp đeo trước ngực.
2. say nam: **Hi! I’m taking photos for my film: “Robots in Old Streets”. Do you want to see?** / Chào! Tớ đang chụp ảnh cho phim của tớ: “Rô-bốt trên những con phố cũ”. Cậu muốn xem không?
3. say phong: **Nam is always near the cranes with a camera! Suspect number three!** / Chỗ nào có hạc là có Nam với cái máy ảnh! Nghi phạm số ba!
4. say nam: **Me? Phong! On the day of the Tet market, I’m not at the market. I’m at the robot club. Look at my photo.** / Tớ á? Phong! Sáng hôm chợ Tết tớ đâu có ở chợ. Tớ ở câu lạc bộ rô-bốt. Xem ảnh của tớ này.
5. vocab `robot`
6. **mcq ảnh `mt_q_robot`** — art: `mt_robot` (words: robot)
   Q: Look at Nam’s photo. What time is it, and where is Nam?
   - ✔ It’s 9:50, and Nam is at the robot club.
   - ✘ It’s 9:50, and Nam is at the Tet market. — *Ảnh ghi “ROBOT CLUB · 9:50 a.m.”: Nam ở câu lạc bộ rô-bốt, cách chợ cả cây số.*
   - ✘ It’s 4:47, and Nam is at school. — *4:47 là giờ của một tấm ảnh khác. Ảnh đội rô-bốt ghi 9:50 sáng, ở câu lạc bộ.*
7. stmt `nam_club`
8. clue `mt_robot`
9. nar: Con hạc ON được đặt lên mái lán sạp bánh chưng sau 9 giờ 40, lúc mọi người chạy vào đỡ bà Năm. Lúc 9 giờ 50 Nam đang ở câu lạc bộ rô-bốt, cách chợ cả cây số.
10. say nam: **And look at this photo. It’s from the class camera, at school, one Thursday at 4:47. Look in the corner!** / Còn xem tấm này nữa. Ảnh trong máy ảnh của lớp, ở trường, một chiều thứ Năm lúc 4 giờ 47. Nhìn vào góc ảnh ấy!
11. vocab `corner`
12. nar: Trong ảnh, ở góc phòng truyền thống, một bạn gái tóc dài, mặc áo xanh ngọc, đang ngồi gấp một con hạc giấy trắng. Mặt bạn ấy cúi xuống, không rõ. Cạnh bạn ấy là một chiếc cặp màu hồng, treo một ngôi sao giấy trắng.
13. lesson `mt_l_describe`
14. vocab `long_hair`
15. **mcq ảnh `mt_q_photo`** — art: `mt_photo447` (words: long_hair, corner, paper_crane)
    Q: Look at the girl in the corner. Which sentence is right?
    - ✔ She has long hair, and she’s folding a paper crane.
    - ✘ She has short hair, and she’s taking a photo. — *Bạn gái ấy có tóc dài (long hair), và đang gấp (folding) một con hạc giấy, không phải chụp ảnh.*
    - ✘ She’s wearing glasses, and she’s reading a book. — *Trong ảnh bạn ấy không đeo kính, cũng không đọc sách. Bạn ấy đang gấp hạc giấy.*
16. clue `mt_photo447`
17. **write `mt_w_photo`** — Ghi vào sổ tay. Viết câu: “Bạn gái ấy có mái tóc dài.” (words: long_hair)
    model: **The girl has long hair.**
    accepted:
    - `{The|This|That} girl has long hair{| in the photo| in the corner}.`
    - `She has long hair{| in the photo}.`
    - `{The|This|That} girl in the {photo|corner} has long hair.`
18. say nam: **I take the photo, so I’m not in it. And it isn’t Thu Ha: her hair is short. It isn’t Lan: Lan’s bag is blue.** / Tớ là người chụp, nên tớ không có trong ảnh. Cũng không phải chị Thu Hà: tóc chị ấy ngắn. Không phải Lan: cặp của Lan màu xanh.

idle: say nam: **Robots in old streets! It’s a funny film, and a sad film too.** / Rô-bốt trên những con phố cũ! Một bộ phim vui, mà cũng buồn nữa.

#### `mt_kim` — npc `cokim`, nhãn “Cô Kim quán trà” (16.8, 3.2), phòng `mt_street`, thing when `['ch=2']`
**Beat `mt_kim_talk`** — when `['ch=2', 'beat:mt_step_look']`
1. nar: Cô Kim đang lau bàn trước quán trà. Quán trà của cô mở cửa từ 7 giờ sáng.
2. say cokim: **Good morning, detective! Is there a paper crane on your step this morning?** / Chào cháu, thám tử! Sáng nay có con hạc giấy trên bậc cửa nhà cháu phải không?
3. say cokim: **At half past seven, it’s raining a little. A small person in a long raincoat is at Mr. Thanh’s door. The person is writing something.** / Lúc bảy giờ rưỡi, trời mưa lâm râm. Có một người nhỏ nhắn mặc áo mưa dài đứng ở cửa hiệu sách ông Thanh. Người đó đang viết gì đó.
4. stmt `kim_bookshop`
5. say cokim: **At twenty to eight, the person is at your door. He or she puts something on your step and goes away, fast. I can’t see the face: the raincoat has a big hood.** / Tám giờ kém hai mươi, người đó tới trước cửa nhà cháu. Người đó đặt thứ gì đó lên bậc cửa rồi đi thật nhanh. Cô không thấy mặt: áo mưa có mũ trùm to lắm.
6. stmt `kim_step`
7. **mcq nghe `mt_q_kim`** — listen: *At twenty to eight, the person is at your door. I can’t see the face.* (speaker cokim)
   Q: Nghe cô Kim. Lúc 7 giờ 40, người mặc áo mưa ở đâu?
   - ✔ Ở trước cửa nhà thám tử.
   - ✘ Ở trong tiệm bánh. — *Tiệm bánh đang đóng cửa. Cô Kim nói “the person is at your door”: ở trước cửa nhà thám tử.*
   - ✘ Ở Uỷ ban. — *Cô Kim không nhắc tới Uỷ ban. Lúc 7 giờ 40 người đó ở trước cửa nhà thám tử.*
8. say phong: **A small person… Tuan is very tall. Hmm!** / Một người nhỏ nhắn… Anh Tuấn thì cao lêu nghêu. Hừm!

idle: say cokim: **Tea, detective? My tea is good with Grandma Hanh’s cakes. I miss them!** / Uống trà không cháu? Trà của cô uống với bánh bà Hạnh là ngon nhất. Cô nhớ bánh của bà quá!

#### `mt_sang` — npc `sang`, nhãn “Anh Sang” (12.8, 6.6), phòng `mt_street`, thing when `['ch=2']`
**Beat `mt_sang_talk`** — when `['ch=2']`
1. nar: Anh Sang ngồi ở ghế dài trước dãy cửa hàng, nhưng lần này không viết lời chê nào. Anh đang vẽ tiệm bánh, rất cẩn thận.
2. say sang: **Hi, detective. I’m drawing the bakery. A true picture this time!** / Chào em, thám tử. Anh đang vẽ tiệm bánh. Lần này là tranh vẽ thật!
3. vocab `review`
4. say me: **Sang, think about the man in the big helmet. Do you remember anything about him?** / Anh Sang, anh nhớ lại người đàn ông đội mũ bảo hiểm to nhé. Anh có nhớ gì về ông ta không?
5. say sang: **His face? No. But his helmet is black, and there’s a red star sticker on it. I always see that star.** / Mặt ông ta á? Không. Nhưng mũ bảo hiểm của ông ta màu đen, có một hình dán ngôi sao đỏ. Lần nào anh cũng thấy ngôi sao ấy.
6. vocab `helmet`, `sticker`
7. stmt `sang_helmet`
8. **mcq nghe `mt_q_sang`** — listen: *His helmet is black, and there’s a red star sticker on it.* (speaker sang; words: helmet, sticker, review)
   Q: Nghe anh Sang. Mũ bảo hiểm của người đàn ông thế nào?
   - ✔ Màu đen, có hình dán ngôi sao đỏ.
   - ✘ Màu đỏ, có hình dán ngôi sao đen. — *Ngược rồi! Anh Sang nói “his helmet is black” (mũ màu đen) và “a red star sticker” (hình dán ngôi sao đỏ).*
   - ✘ Màu trắng, không có hình dán. — *Anh Sang nói mũ màu đen (black) và có một hình dán (sticker) ngôi sao đỏ.*

idle: say sang: **Hot and soft bread, and a true review. That’s my new rule.** / Bánh mì nóng và mềm, và lời nhận xét thật lòng. Đó là quy tắc mới của anh.

#### `mt_signpost` — prop `meeting_signpost`, nhãn “Biển chỉ đường” (17.8, 2.2, 0.6 × 0.9), phòng `mt_street`
idle: nar: Tấm biển chỉ đường: “TOWN HALL →”. Uỷ ban phường ở cuối phố Bạch Đằng, đi qua cửa bên phải.

#### `mt_thanh` — npc `thanh`, nhãn “Ông Thanh, chủ hiệu sách” (13.8, 2.4), phòng `mt_bookshop`
**Beat `mt_thanh_talk`** — when `['ch=2']`
1. nar: Hiệu sách ông Thanh nhỏ xíu, cũ kỹ, sách xếp cao tới trần. Mùi giấy cũ thơm thơm. Ông Thanh, tóc bạc, đội mũ nồi, kính trễ xuống mũi, đứng sau quầy. Trên quầy có một con hạc giấy trắng nhỏ.
2. say thanh: **Welcome, young detectives! This bookshop is seventy years old. It’s older than me!** / Chào các thám tử nhỏ! Hiệu sách này bảy mươi năm tuổi rồi. Nó còn già hơn cả ông!
3. say me: **Mr. Thanh, do you sell paper for paper cranes?** / Ông Thanh ơi, ông có bán giấy gấp hạc không ạ?
4. say thanh: **Yes! White Crane paper. It’s very special: there’s a tiny crane mark on every piece, in the corner. And only my shop sells it in Hai Duong.** / Có chứ! Giấy White Crane (Hạc Trắng). Loại này đặc biệt lắm: tờ nào cũng có một dấu hình con hạc nhỏ xíu ở góc. Mà cả Hải Dương chỉ hiệu ông bán thôi.
5. say thanh: **Only one customer buys it: a quiet girl with long hair. She always comes on Sunday mornings, at half past seven, and she always buys one pack. She never says her name.** / Chỉ có một khách mua: một cô bé ít nói, tóc dài. Sáng Chủ nhật nào cô bé cũng đến lúc bảy giờ rưỡi, lần nào cũng mua một xấp. Cô bé chẳng bao giờ nói tên.
6. vocab `pack`
7. stmt `thanh_girl`
8. **mcq nghe `mt_q_thanh`** — listen: *She always comes on Sunday mornings, at half past seven, and she always buys one pack.* (speaker thanh; words: customer, pack, always)
   Q: Nghe ông Thanh. Cô bé mua giấy White Crane khi nào?
   - ✔ Sáng Chủ nhật nào cũng đến, lúc bảy giờ rưỡi.
   - ✘ Chiều thứ Bảy, lúc bốn giờ. — *Ông Thanh nói “on Sunday mornings, at half past seven”: sáng Chủ nhật, bảy giờ rưỡi.*
   - ✘ Thỉnh thoảng mới đến, không có giờ nào cố định. — *Ông nói “She always comes…”: lúc nào cũng đến, đúng sáng Chủ nhật, bảy giờ rưỡi.*
9. say thanh: **I open at eight, so she waits at my door. Then she folds a little crane for me, every time. Look, here’s one!** / Ông mở cửa lúc tám giờ, nên cô bé đứng chờ ở cửa. Rồi lần nào cô bé cũng gấp tặng ông một con hạc nhỏ. Xem này, một con đây!
10. doc `mt_sales`
11. nar: Bạn sững lại. Hiệu sách ở ngay cạnh tiệm bánh nhà Lan. Con hạc đầu tiên, SAVE, xuất hiện ở bậu cửa sổ phòng bà Hạnh vào một sáng Chủ nhật…
12. **mcq `mt_q_sunday`**
    Q: Con hạc SAVE xuất hiện vào một sáng Chủ nhật, ở cửa sổ phòng bà Hạnh. Lời ông Thanh cho biết điều gì?
    - ✔ The quiet girl is on Bach Dang Street every Sunday morning.
    - ✘ The quiet girl is Lan. — *Lan sống ngay cạnh hiệu sách, ông Thanh biết Lan từ bé. Ông nói cô bé mua giấy “never says her name”: một khách lạ, không phải Lan.*
    - ✘ Mr. Thanh folds all the cranes. — *Ông Thanh chỉ bán giấy và được tặng một con hạc nhỏ. Sổ bán hàng cho thấy người mua giấy White Crane là cô bé ít nói.*

idle: say thanh: **Books, paper, pens… and stories. An old shop is full of stories.** / Sách, giấy, bút… và chuyện. Một cửa hàng cũ chứa đầy những câu chuyện.

#### `mt_shelf` — prop `meeting_papershelf`, nhãn “Giá giấy màu” (4.6, 1.6, 2.6 × 1.0), phòng `mt_bookshop`
**Beat `mt_shelf_look`** — when `['ch=2', 'beat:mt_thanh_talk']`
1. nar: Trên giá giấy, ngăn “WHITE CRANE PAPER” trống trơn. Ông Thanh dán ở đó một mẩu giấy: “No White Crane paper today. Sorry!”
2. say thanh: **There isn’t any White Crane paper today. The new packs come on Monday. Here’s my last piece: I keep it for my shop window. Hold it up to the light.** / Hôm nay không còn tờ giấy White Crane nào. Thứ Hai mới có xấp mới. Đây là tờ cuối cùng: ông giữ để bày ở tủ kính. Cháu giơ nó lên chỗ sáng mà xem.
3. lesson `mt_l_count`
4. vocab `mark`
5. nar: Bạn giơ tờ giấy lên trước ô cửa sổ. Ở góc tờ giấy hiện ra một con hạc nhỏ xíu, mờ mờ. Bạn soi tiếp sáu con hạc trong sổ tay: con nào cũng có con hạc nhỏ ấy ở một góc cánh. Đúng là giấy White Crane.
6. clue `mt_paper`
7. **fill `mt_fill_paper`** — `How ___ White Crane paper is there today? — There isn’t any.` · đáp án `much` · lựa chọn much / many / a (words: paper)
   why: *“paper” (giấy) là danh từ không đếm được, nên hỏi “How much paper”. “How many” dùng cho thứ đếm được (How many packs?); “a” không đứng sau “How”.*
8. nar: Rồi bạn soi con hạc thứ bảy. Không có con hạc nhỏ nào. Giấy của nó dày hơn, màu kem… Không phải giấy White Crane.

idle: nar: Giá giấy màu của ông Thanh. Ngăn “WHITE CRANE PAPER” trống trơn.

#### `mt_orderbook` — prop `meeting_orderstand`, nhãn “Sổ đặt hàng” (8.0, 6.6, 0.8 × 0.9), phòng `mt_bookshop`
**Beat `mt_orderbook_look`** — when `['ch=2', 'beat:mt_shelf_look', 'stmt:kim_step']`
1. nar: Trên giá gỗ cạnh cửa là cuốn sổ nhỏ buộc dây, bìa ghi “ORDER BOOK — Can’t find it? Write it here!”. Tối nào ông Thanh cũng treo nó ngoài cửa để khách viết khi tiệm đóng cửa.
2. vocab `order`
3. say thanh: **I open at eight. At eight o’clock this morning, there’s a new line in my order book. No name, of course!** / Ông mở cửa lúc tám giờ. Tám giờ sáng nay, trong sổ đặt hàng có thêm một dòng mới. Tất nhiên là không có tên!
4. stmt `thanh_order`
5. doc `mt_orderdoc`
6. **read `mt_read_order`** — doc `mt_orderdoc` (words: order, ink, pack)
   - `mt_ro1` What does the new line ask for?
     - ✔ two packs of White Crane paper
     - ✘ five blue pens — *Năm cây bút xanh là dòng của chị Thu Hà, từ thứ Năm. Dòng mới sáng nay đặt “WHITE CRANE PAPER · 2 PACKS”.*
     - ✘ a robot magazine — *Tạp chí rô-bốt là dòng Nam viết hôm thứ Tư. Dòng mới đặt hai xấp giấy White Crane.*
   - `mt_ro2` What colour is the ink of the new line?
     - ✔ blue
     - ✘ black — *Mực đen là dòng của Nam. Dòng mới viết bằng mực xanh, giống chữ trên những con hạc.*
     - ✘ red — *Trong sổ không có dòng nào mực đỏ. Dòng mới viết bằng mực xanh.*
7. **mcq ảnh `mt_q_newline`** — art: `mt_order` (words: dot, handwriting)
   Q: Look at the new line. What do you see?
   - ✔ Every A has a dot, like the A on the cranes.
   - ✘ Every A has a line, like the A on Tuan’s board. — *Nhìn lại nhé: chữ A trong CRANE, PAPER, PACKS có một dấu chấm ở giữa, không phải gạch ngang.*
   - ✘ There aren’t any capital letters. — *Dòng mới viết toàn chữ in hoa: WHITE CRANE PAPER · 2 PACKS · PLEASE!*
8. clue `mt_order`
9. say phong: **So the crane person writes this line! This morning, before eight!** / Vậy người gấp hạc viết dòng này! Sáng nay, trước tám giờ!
10. **mcq `mt_q_seven`** (words: mark, paper)
    Q: Why is the seventh crane on different paper, without the crane mark?
    - ✔ Because there isn’t any White Crane paper today.
    - ✘ Because the crane person doesn’t like white paper. — *Sáu con trước đều gấp bằng giấy White Crane màu trắng. Hôm nay người gấp hạc hết giấy, tiệm cũng hết, nên phải đặt thêm hai xấp và gấp con thứ bảy bằng loại giấy khác.*
    - ✘ Because Mr. Thanh folds it. — *Ông Thanh không gấp những con hạc có chữ. Ông chỉ bán giấy, và hôm nay giấy White Crane đã hết.*
11. say phong: **Let’s put this morning in order, detective!** / Mình xếp lại sáng nay theo thứ tự đi, thám tử!
    **timeline `mt_time_morning`** — Cùng Phong xếp lại sáng nay. (Sổ tay có giờ: lời Lan `lan_morning` 8:10, lời cô Kim `kim_bookshop` 7:30 và `kim_step` 7:40, lời ông Thanh `thanh_order` 8:00.)
    - 7:30 — Somebody writes a new line in Mr. Thanh’s order book.
    - 7:40 — Somebody puts a paper crane on the detective’s step.
    - 8:00 — Mr. Thanh opens the bookshop and sees the new line.
    - 8:10 — Lan comes to the detective’s house with the newspaper.
12. say thanh: **Two packs! She’s very busy with her cranes, I think.** / Hai xấp cơ! Chắc cô bé đang bận gấp hạc lắm đây.
13. flag `mt_morning`

idle: nar: Cuốn sổ đặt hàng của ông Thanh, có dòng mực xanh mới viết sáng nay.

### 6.3. Chương 3 — `mt_street`, `mt_lobby`, `mt_archive`

#### `mt_lan3` — npc `lan`, nhãn “Lan” (17.6, 5.2), phòng `mt_street`, thing when `['ch=3']`
**Beat `mt_lan_way`** — when `['ch=3']`
1. say lan: **The town hall is at the end of our street. Go along Bach Dang Street, and it’s on your right, opposite the post office.** / Uỷ ban ở cuối phố tớ thôi. Đi dọc phố Bạch Đằng, nó ở bên tay phải, đối diện bưu điện.
2. vocab `opposite`, `between`
3. lesson `mt_l_compare`
4. say lan: **Mr. Quach always says: “A shopping centre is bigger and more modern than the old shops.”** / Ông Quách lúc nào cũng nói: “Trung tâm thương mại to hơn và hiện đại hơn những cửa hàng cũ.”
5. vocab `modern`
6. say lan: **Bigger, yes. But our street is older and friendlier!** / To hơn thì đúng. Nhưng phố tớ lâu đời hơn và thân thiện hơn!
7. **fill `mt_fill_more`** — `A shopping centre is ___ modern than the old shops.` · đáp án `more` · lựa chọn more / most / much (words: modern, shopping_centre)
   why: *“modern” là tính từ dài, so sánh hơn thì dùng “more modern than”. “most” là so sánh nhất (chưa học ở đây); “much modern” không đúng.*
8. **order `mt_ord_way`** — Xếp lại: “Uỷ ban ở đối diện bưu điện.” → **The town hall is opposite the post office.** (also: The post office is opposite the town hall.; extra: `between`; words: opposite, town_hall)
9. **mcq `mt_q_between`** (words: between)
   Q: Where is Mr. Thanh’s bookshop?
   - ✔ It’s between the bakery and the tea shop.
   - ✘ It’s opposite the town hall. — *Đối diện Uỷ ban là bưu điện (Lan vừa nói). Hiệu sách ông Thanh ở giữa tiệm bánh và quán trà cô Kim.*
   - ✘ It’s behind the cinema. — *Hiệu sách không ở sau rạp chiếu phim. Nó nằm giữa tiệm bánh và quán trà: between the bakery and the tea shop.*
10. say lan: **Come on! Grandma and Tuan are at the town hall now, with all the cake boxes.** / Đi nào! Bà với anh Tuấn đang ở Uỷ ban rồi, mang theo cả chồng hộp bánh.

idle: say lan: **Go along the street. The town hall is on your right!** / Đi dọc phố nhé. Uỷ ban ở bên tay phải!

#### `mt_ngoc` — npc `ngoc`, nhãn “Cô Ngọc, cán bộ Uỷ ban” (4.4, 1.8), phòng `mt_lobby`
**Beat `mt_ngoc_talk`** — when `['ch>=3']`
1. nar: Sảnh Uỷ ban phường mát rượi, sàn đá sáng bóng, một dải thảm đỏ chạy dọc lối đi. Sau bàn tiếp đón, cô Ngọc, cán bộ Uỷ ban, mỉm cười.
2. say ngoc: **Good afternoon! Are you here for the meeting? It starts at four o’clock in the meeting room.** / Chào các cháu! Các cháu đến dự họp à? Bốn giờ bắt đầu, ở phòng họp.
3. say ngoc: **Visitors must sign the visitor book. And in the meeting room, you mustn’t run or shout.** / Khách phải ký tên vào sổ khách. Còn trong phòng họp thì không được chạy hay la hét.
4. vocab `sign`
5. **mcq `mt_q_rules`** (words: visitor, sign)
   Q: What must visitors do?
   - ✔ They must sign the visitor book.
   - ✘ They must run to the meeting room. — *Ngược lại! Cô Ngọc nói “you mustn’t run or shout”: không được chạy hay la hét. Khách phải ký tên vào sổ khách.*
   - ✘ They mustn’t come to the meeting. — *Cuộc họp mở cho mọi người dân phố Bạch Đằng. Khách chỉ cần ký tên vào sổ khách.*
6. say me: **Ms. Ngoc, can we read Quach Phat’s plan for the meeting?** / Cô Ngọc ơi, chúng cháu đọc kế hoạch của Quách Phát cho cuộc họp được không ạ?
7. lesson `mt_l_wh`
8. vocab `plan`
9. **order `mt_ord_ask`** — Hỏi cô Ngọc: “Kế hoạch của Quách Phát ở đâu ạ?” → **Where is Quach Phat’s plan?** (extra: `what`; words: plan)
10. say ngoc: **It’s in the records room, through that door. Everybody can read it. Mr. Long is there already.** / Ở phòng lưu trữ, cháu đi qua cánh cửa phía trên kia. Ai cũng được đọc. Bác Long đang ở đó rồi.

idle: say ngoc: **Please sign the visitor book, and please don’t run!** / Các cháu nhớ ký sổ khách, và đừng chạy nhé!

#### `mt_vbook` — prop `meeting_visitorbook`, nhãn “Sổ khách” (6.9, 2.8, 0.7 × 0.8), phòng `mt_lobby`
**Beat `mt_vbook_look`** — when `['ch>=3', 'beat:mt_ngoc_talk']`
1. nar: Cuốn sổ khách nằm mở trên giá. Bạn cầm bút ký tên.
2. **write `mt_w_sign`** — Viết vào sổ khách lý do bạn tới. Viết câu: “Tôi đến dự cuộc họp.” (words: visitor, sign)
   model: **I am here for the meeting.**
   accepted:
   - `{I am|I’m} here for the meeting{| at four| at four o’clock| today}.`
   - `{I am|I’m} here for {the|this} {town hall |}meeting{| , Ms. Ngoc}.`
3. doc `mt_vdoc`
4. nar: Bạn đọc lướt những dòng phía trên. Dòng thứ tư viết bằng mực xanh, toàn chữ in hoa: QUACH TUONG VY. Chữ A trong QUACH có một dấu chấm nhỏ ở giữa, giống hệt chữ A trên những con hạc.
5. vocab `family_name`, `daughter`
6. **read `mt_read_visitors`** — doc `mt_vdoc` (words: visitor, family_name)
   - `mt_rv1` Who is with Mr. Quach at 2:10?
     - ✔ Quach Tuong Vy, from class 6B
     - ✘ Thu Ha — *Chị Thu Hà ký tên lúc 1:30, một mình, để viết bài. Lúc 2:10 người đi cùng ông Quách ghi “QUACH TUONG VY (6B) — with my dad”.*
     - ✘ Mr. Long — *Bác Long ký lúc 1:00. Dòng 2:10 sau ông Quách là QUACH TUONG VY, lớp 6B, “with my dad” (đi cùng bố).*
   - `mt_rv2` What is Vy’s family name?
     - ✔ Quach
     - ✘ Tuong — *Ở Việt Nam, họ đứng đầu tiên: QUACH Tuong Vy. “Tuong Vy” là tên (Tường Vy).*
     - ✘ Vy — *Vy là tên gọi của bạn ấy. Họ đứng đầu tiên: QUACH.*
7. clue `mt_visitors`
8. say lan: **Quach? Vy’s family name is Quach? “With my dad”… So Mr. Quach is Vy’s dad!** / Quách? Họ của Vy là Quách à? “Đi cùng bố”… Vậy ông Quách là bố của Vy!
9. **fill `mt_fill_daughter`** — `Vy is Mr. Quach’s ___.` · đáp án `daughter` · lựa chọn daughter / son / sister (words: daughter, family_name)
   why: *Vy là con gái của ông Quách: daughter. “son” là con trai, “sister” là chị hoặc em gái. Ở Việt Nam con thường mang họ của bố, nên Vy họ Quách.*

idle: nar: Sổ khách của Uỷ ban. Dòng mực xanh: QUACH TUONG VY (6B) — with my dad.

#### `mt_notice` — prop `meeting_noticeboard`, nhãn “Bảng tin” (9.0, 0.7, 2.0 × 0.9), phòng `mt_lobby`
idle:
1. doc `mt_notice`
2. nar: Bên cạnh tờ thông báo là tờ nội quy: “Visitors must sign the visitor book. You mustn’t run or shout in the meeting room. Please turn off your phone.”

#### `mt_quach` — npc `quach`, nhãn “Ông Quách” (11.0, 2.6), phòng `mt_lobby`, thing when `['ch=3']`
**Beat `mt_quach_talk`** — when `['ch=3', 'beat:mt_vbook_look']`
1. nar: Một người đàn ông mặc vest xám, đeo kính, đứng dưới chiếc đồng hồ lớn, tay cầm tập tài liệu dày. Bạn nhận ra ngay: người ngồi ăn trưa với Vy ở nhà hàng bác Tư, người nghe điện thoại ở chợ hoa ngày Tết. Ông Quách.
2. say quach: **Ah, the young detectives. I know you from the newspaper. You’re very clever.** / À, các thám tử nhỏ. Tôi biết các cháu qua báo. Các cháu thông minh lắm.
3. say quach: **A shopping centre is good for Bach Dang Street. It’s bigger, cleaner and more modern than the old shops. And there are more jobs too.** / Trung tâm thương mại tốt cho phố Bạch Đằng. Nó to hơn, sạch hơn và hiện đại hơn những cửa hàng cũ. Lại có thêm nhiều việc làm nữa.
4. stmt `quach_good`
5. say me: **Mr. Quach, what about Khang? He makes trouble for the old shops.** / Ông Quách, còn Khang thì sao ạ? Anh ta gây chuyện cho những cửa hàng cũ.
6. say quach: **Khang? He isn’t in my company. I don’t know him well. And my company never makes trouble for anybody.** / Khang à? Cậu ta không làm cho công ty tôi. Tôi không biết rõ cậu ta. Và công ty tôi không bao giờ gây chuyện với ai cả.
7. stmt `quach_khang`
8. **mcq nghe `mt_q_quach`** — listen: *Khang? He isn’t in my company. And my company never makes trouble for anybody.* (speaker quach; words: never)
   Q: Nghe ông Quách. Ông nói gì về Khang?
   - ✔ Khang không làm cho công ty ông.
   - ✘ Khang là trợ lý giỏi nhất của ông. — *Ông Quách nói “He isn’t in my company”: Khang không làm cho công ty ông. (Lời ấy có đúng không thì phải kiểm tra.)*
   - ✘ Khang đang ở nhà xem bóng đá. — *Ông Quách không nói về bóng đá. Ông nói Khang không làm cho công ty ông, và công ty ông không bao giờ gây chuyện.*
9. nar: Ông Quách liếc đồng hồ rồi quay đi. Ở góc sảnh, Vy ngồi im trên ghế dài, cúi đầu.

idle: say quach: **The meeting starts at four. Please don’t be late, children.** / Bốn giờ là họp. Các cháu đừng đến muộn nhé.

#### `mt_vy` — npc `vy`, nhãn “Vy” (16.0, 6.6), phòng `mt_lobby`, thing when `['ch>=3']`
**Beat `mt_vy_talk`** — when `['ch=3', 'beat:mt_vbook_look']`
1. nar: Vy ngồi một mình ở góc sảnh, tay gấp một ngôi sao giấy. Chiếc cặp màu hồng đặt bên cạnh, treo lủng lẳng một ngôi sao giấy trắng.
2. say me: **Hi, Vy. Is Mr. Quach your dad?** / Chào Vy. Ông Quách là bố cậu à?
3. say vy: **…Yes. He’s my dad. Please don’t be angry with him. He’s a good dad. He’s just very busy.** / …Ừ. Bố tớ đấy. Các cậu đừng giận bố tớ nhé. Bố tớ là một người bố tốt. Chỉ là bố rất bận.
4. vocab `shy`
5. say me: **Vy, do you like the shopping centre plan?** / Vy, cậu có thích kế hoạch trung tâm thương mại không?
6. say vy: **No. I love the old shops: the bookshop, the bakery… But I can’t say it to my dad. I’m very shy.** / Không. Tớ thương những cửa hàng cũ: hiệu sách, tiệm bánh… Nhưng tớ không nói được với bố. Tớ nhút nhát lắm.
7. **mcq `mt_q_vy`** (words: shy, shopping_centre)
   Q: What does Vy think about the shopping centre plan?
   - ✔ She doesn’t like it, but she can’t say it to her dad.
   - ✘ She loves it because it’s modern. — *Vy nói “No. I love the old shops”: bạn ấy không thích kế hoạch, bạn ấy thương những cửa hàng cũ.*
   - ✘ She doesn’t know about the plan. — *Vy biết kế hoạch của bố. Bạn ấy không thích nó, nhưng “I can’t say it to my dad”: không nói được với bố.*
8. nar: Vy cúi xuống, vuốt phẳng ngôi sao giấy trên đầu gối. Bạn để ý chiếc cặp hồng, và ngôi sao giấy treo trên đó…
9. say vy: **Detective… please go to the meeting at four. Please.** / Thám tử… cậu nhớ đến cuộc họp lúc bốn giờ nhé. Nhớ nhé.

idle: nar: Vy ngồi lặng lẽ gấp giấy, chiếc cặp hồng đặt bên cạnh.

#### `mt_phong_l` — npc `phong`, nhãn “Phong” (8.8, 5.6), phòng `mt_lobby`, thing when `['ch>=3']`
**Beat `mt_phong_vy`** — when `['ch=3', 'beat:mt_vy_talk']`
1. say phong: **Vy is Mr. Quach’s daughter! She’s in my class, and she never says anything!** / Vy là con gái ông Quách! Bạn ấy học cùng lớp tớ, mà chẳng bao giờ nói gì!
2. say phong: **Wait… Vy always folds paper. And her dad is Mr. Quach. And the seventh crane…** / Khoan… Vy lúc nào cũng gấp giấy. Bố bạn ấy là ông Quách. Mà con hạc thứ bảy…
3. say me: **Slow down, Phong. Thinking isn’t enough. Remember Mr. Long: a good detective always needs proof.** / Từ từ đã, Phong. Nghĩ thôi chưa đủ. Nhớ lời bác Long không: thám tử giỏi luôn cần bằng chứng.
4. say phong: **I know, I know. Proof first! Mr. Long is in the records room. Let’s go.** / Biết rồi, biết rồi. Bằng chứng trước đã! Bác Long ở phòng lưu trữ. Đi thôi.
5. **fill `mt_fill_but`** — `Vy is very quiet, ___ she notices everything.` · đáp án `but` · lựa chọn but / so / because (words: shy)
   why: *“but” (nhưng) nối hai ý trái ngược: Vy rất ít nói, NHƯNG lại để ý mọi thứ. “so” đứng trước kết quả, “because” đứng trước lý do: ít nói đâu phải là lý do hay kết quả của việc để ý mọi thứ.*

**Beat `mt_phong_table`** — when `['ch>=4']` (xem 6.4)

idle: say phong: **Proof first, proof first… It’s my new song!** / Bằng chứng trước, bằng chứng trước… Đó là bài hát mới của tớ!

#### `mt_file` — prop `meeting_filetable`, nhãn “Hồ sơ của Quách Phát” (9.4, 3.6, 4.4 × 1.2), phòng `mt_archive`
**Beat `mt_file_look`** — when `['ch>=3', 'beat:mt_ngoc_talk']`
1. nar: Trên bàn dài giữa phòng lưu trữ là một tập hồ sơ dày, bìa xanh: “QUACH PHAT COMPANY — BACH DANG SHOPPING CENTRE — PLAN”. Bạn lật tới trang có bảng danh sách.
2. doc `mt_plandoc`
3. **read `mt_read_plan`** — doc `mt_plandoc` (words: plan, assistant)
   - `mt_rp1` What do the old shops say to Quach Phat?
     - ✔ No
     - ✘ Yes — *Cột “Answer” ghi NO ở mọi dòng: cửa hàng nào cũng nói “không” với Quách Phát.*
     - ✘ Maybe — *Không có dòng nào ghi “maybe” (có lẽ). Tất cả đều là NO.*
   - `mt_rp2` Who visits the old shops for Quach Phat?
     - ✔ Khang, their assistant
     - ✘ Mr. Quach — *Cột “Who visits them?” ghi “Khang, our assistant” ở mọi dòng, không phải ông Quách.*
     - ✘ Thu Ha — *Chị Thu Hà là phóng viên, không làm cho Quách Phát. Người tới các cửa hàng là “Khang, our assistant”.*
   - `mt_rp3` Which place is on the list?
     - ✔ Sao Mai Cinema
     - ✘ the museum — *Bảo tàng (Vụ 5) không có trong danh sách: vụ ấy không dính tới Quách Phát.*
     - ✘ the fun park — *Khu vui chơi (Vụ 3) không có trong danh sách: vụ ấy không dính tới Quách Phát.*
4. clue `mt_plan`
5. nar: Bạn lặng người. Nhà hàng bác Tư, sạp bánh chưng của bà Năm, rạp Sao Mai, tiệm bánh nhà Lan, hiệu sách, quán trà… Những nơi gặp chuyện xui chính là những nơi đã nói “không” với Quách Phát. Và người tới “nói chuyện” với họ luôn là Khang.
6. **contra `mt_contra_khang`**
   q: Một lời khai không đúng sự thật. Chọn lời khai đó và chứng cứ bác bỏ nó.
   stmts: `tuan_bakery`, `thuha_hosp`, `nam_club`, `kim_step`, `quach_good`, `quach_khang` · evid: `mt_card`, `mt_plan`, `mt_worklist`, `mt_pass`, `mt_robot`
   stmt: `quach_khang` · ev: `mt_plan`, `mt_card` · words: assistant, business_card
   why: *Ông Quách nói Khang không làm cho công ty ông. Nhưng chính bản kế hoạch Quách Phát nộp cho Uỷ ban ghi “Khang, our assistant” (Khang, trợ lý của chúng tôi), và tấm danh thiếp Khang đánh rơi ở hẻm sau ghi QUACH PHAT COMPANY · Khang · Assistant. Khang làm cho Công ty Quách Phát. (Lời ông Quách “trung tâm thương mại to hơn, hiện đại hơn” thì không sai.)*
7. say me: **Khang works for Quach Phat. It’s here, in their own plan!** / Khang làm cho Quách Phát. Ghi ngay đây, trong chính bản kế hoạch của họ!

idle: nar: Tập hồ sơ bìa xanh của Công ty Quách Phát, mở ở trang danh sách các cửa hàng cũ.

#### `mt_oldphoto` — prop `meeting_oldphoto`, nhãn “Ảnh phố cũ” (4.2, 0.7, 1.6 × 0.9), phòng `mt_archive`
idle: nar: Một bức ảnh đen trắng lớn: phố Bạch Đằng năm mươi năm trước. Trước một tiệm bánh nhỏ có mái hiên sọc, một cô gái trẻ đang cười, tay bưng khay bánh. Dưới ảnh có dòng chữ nhỏ: “Hanh’s Bakery — the first day”. Bà Hạnh hồi trẻ!

#### `mt_longa` — npc `long`, nhãn “Bác Long” (13.4, 4.8), phòng `mt_archive`, thing when `['ch=3']`
**Beat `mt_long_photo`** — when `['ch=3', 'beat:mt_file_look']`
1. say long: **Detective, good news. My old friend at the police station sends me a photo. Look: Khang’s things.** / Thám tử, có tin tốt. Một người bạn cũ của bác ở đồn công an vừa gửi cho bác một tấm ảnh. Xem này: đồ đạc của Khang.
2. nar: Trên màn hình chiếc điện thoại cũ của bác Long là ảnh những đồ vật công an thu được trên xe máy của Khang: một chiếc mũ bảo hiểm to màu đen, dán một ngôi sao đỏ; một xấp thiệp vàng chưa viết; mấy phong bì, mỗi cái ghi “100,000”.
3. **mcq ảnh `mt_q_helmet`** — art: `mt_helmet` (words: helmet, sticker, review)
   Q: Look at Khang’s helmet and the yellow cards. What do they show?
   - ✔ Khang is the man in the big helmet: he pays Sang for bad reviews.
   - ✘ Khang sells helmets at the market. — *Không ai nói Khang bán mũ bảo hiểm. Mũ đen có ngôi sao đỏ đúng như anh Sang tả, cùng xấp thiệp vàng và phong bì 100.000 đồng: Khang là người trả tiền cho anh Sang viết lời chê.*
   - ✘ Sang’s helmet is at the police station. — *Anh Sang đội mũ lưỡi trai đen, không phải mũ bảo hiểm. Chiếc mũ bảo hiểm trong ảnh là của Khang.*
4. clue `mt_helmet`
5. say long: **A black helmet with a red star sticker, and yellow cards, like the bad review on Grandma Hanh’s board.** / Mũ bảo hiểm đen dán ngôi sao đỏ, lại thêm thiệp vàng, giống hệt tấm thiệp chê trên bảng nhận xét của bà Hạnh.
6. say long: **The restaurant, the market, the cinema, the bad reviews: one man, every time.** / Nhà hàng, chợ Tết, rạp chiếu phim, những lời chê bịa đặt: lần nào cũng là một người.
7. **write `mt_w_one`** — Ghi vào sổ tay. Viết câu: “Khang đứng sau mọi chuyện rắc rối.” (words: trouble)
   model: **Khang is behind all the trouble.**
   accepted:
   - `Khang {is|’s} behind {all the|all of the|the} trouble{| on Bach Dang Street| , Mr. Long}.`
   - `{Mr. Long, |}Khang {is|’s} behind {all the|all of the|the} trouble.`
8. say long: **And Khang works for Quach Phat. Now we can show it at the meeting.** / Và Khang làm cho Quách Phát. Giờ thì mình có thể chứng minh điều đó ở cuộc họp.

idle: say long: **Proof on the table, and a calm voice. That’s how we talk at a meeting.** / Bằng chứng đặt lên bàn, giọng nói bình tĩnh. Ở cuộc họp mình nói như thế.

### 6.4. Chương 4 — `mt_lobby` và `mt_meeting`

#### `mt_phong_l` (Phong ở sảnh) — **Beat `mt_phong_table`** — when `['ch>=4']`
1. nar: Phong kéo bạn ra một góc sảnh, mở sổ tay. Hai bạn cùng lập bảng: con hạc nào, ở đâu, lúc ấy ai có mặt.
2. doc `mt_cranetable`
3. **read `mt_read_table`** — doc `mt_cranetable` (words: paper_crane)
   - `mt_rtb1` Where is Tuan when the crane THE appears?
     - ✔ at the bakery, all day
     - ✘ at the fun park — *Sổ phụ việc của bà Hạnh ghi hôm ấy anh Tuấn ở tiệm từ 7:00 tới 6:00 chiều.*
     - ✘ at the town hall — *Hôm ấy chẳng có ai ở Uỷ ban cả. Anh Tuấn phụ tiệm bánh cả ngày.*
   - `mt_rtb2` Where is Thu Ha when you find the crane SHOPS?
     - ✔ at the hospital
     - ✘ at the museum — *Thẻ khách ghi chị ở bệnh viện tới 12:40, mà con hạc SHOPS được tìm thấy lúc 12:30.*
     - ✘ at the bakery — *Bảng ghi chị ở bệnh viện (thẻ khách của bệnh viện).*
   - `mt_rtb3` Where is Nam when the crane ON appears?
     - ✔ at the robot club
     - ✘ at the Tet market — *Ảnh đội rô-bốt ghi 9:50: Nam ở câu lạc bộ, cách chợ cả cây số.*
     - ✘ at the cinema — *Bảng ghi Nam ở câu lạc bộ rô-bốt sáng Tết.*
4. say phong: **Three people have an alibi for one crane. Only one person has no alibi at all…** / Ba người có chứng cứ ngoại phạm cho một con hạc. Chỉ có một người không có chứng cứ ngoại phạm nào…
5. say me: **And the handwriting, the paper, the photo… Let’s talk to everybody, Phong.** / Còn nét chữ, loại giấy, tấm ảnh nữa… Mình nói chuyện với mọi người đi, Phong.

#### `mt_long4` — npc `long`, nhãn “Bác Long” (12.4, 5.0), phòng `mt_lobby`, thing when `['ch>=4']`
**Beat `mt_long_line`** — when `['ch>=4']`
1. say long: **The meeting is in half an hour. Let’s put Khang’s story in order, detective. At a meeting, a clear story is a strong story.** / Nửa tiếng nữa là họp. Mình xếp lại câu chuyện về Khang cho có thứ tự nhé, thám tử. Ở cuộc họp, chuyện kể rõ ràng là chuyện kể có sức nặng.
2. **timeline `mt_time_khang`** — Xếp các việc Khang làm vào đúng vụ (words: trouble, schedule)
   - Vụ 4 · Nhà hàng Bếp nhà Tư — Khang drops his business card in the back lane.
   - Chuyện nhỏ · Tiệm bánh — A man in a big helmet pays Sang for bad reviews.
   - Vụ 6 · Chợ Tết — Luc says: “Khang pays me to make trouble.”
   - Vụ 7 · Rạp Sao Mai — Khang says he is watching the football, but the match is off.
   - Hôm nay · Uỷ ban — The plan says: “Khang, our assistant, visits the old shops.”
   *(Chuyện nhỏ `review` có sau Vụ 5, trước Vụ 6. Người chưa chơi chuyện nhỏ vẫn biết chuyện này qua anh Sang và tấm ảnh chiếc mũ bảo hiểm ở chương 2–3.)*
3. say long: **Good. One man, one company, every time. Now, the cranes. Somebody wants us here today. Is that person here now?** / Tốt. Một người, một công ty, lần nào cũng vậy. Giờ đến những con hạc. Có người muốn chúng ta có mặt ở đây hôm nay. Người đó có đang ở đây không?

idle: say long: **Calm, clear, and proof on the table.** / Bình tĩnh, rõ ràng, và đặt bằng chứng lên bàn.

#### `mt_tuan4` — npc `tuan`, nhãn “Anh Tuấn” (2.8, 6.2), phòng `mt_lobby`, thing when `['ch>=4']`
idle: say tuan: **Forty cake boxes, all for the meeting! Grandma says: good cakes make people kind.** / Bốn mươi hộp bánh, tất cả cho cuộc họp! Bà bảo: bánh ngon làm người ta hiền lại.

#### `mt_thuha4` — npc `thuha`, nhãn “Chị Thu Hà” (10.6, 6.8), phòng `mt_lobby`, thing when `['ch>=4']`
idle: say thuha: **My story is almost ready. I only need the last part: the truth!** / Bài của chị gần xong rồi. Chỉ còn thiếu đoạn cuối: sự thật!

#### `mt_nam4` — npc `nam`, nhãn “Nam” (13.8, 6.6), phòng `mt_lobby`, thing when `['ch>=4']`
idle: say nam: **Can I take photos in the meeting room? Ms. Ngoc says yes, but no flash!** / Tớ chụp ảnh trong phòng họp được không? Cô Ngọc bảo được, nhưng không được bật đèn flash!

#### `mt_vy` (Vy ở sảnh, chương 4) — chỉ idle như chương 3.

#### `mt_lan4` — npc `lan`, nhãn “Lan” (6.2, 5.6), phòng `mt_lobby`, thing when `['ch>=4']`
**Beat `mt_truth`** — when `['ch>=4', 'beat:mt_phong_table', 'beat:mt_long_line']`
1. nar: 3 giờ 45. Ở sảnh Uỷ ban, mọi người đứng quanh bạn: Lan, Phong, bác Long, anh Tuấn, chị Thu Hà, Nam… và Vy, vẫn ngồi trên chiếc ghế dài ở góc, ôm chiếc cặp hồng.
2. say lan: **Detective, the meeting starts in fifteen minutes. And the cranes? Do you know the answer?** / Thám tử, mười lăm phút nữa là họp rồi. Còn những con hạc thì sao? Cậu biết đáp án chưa?
3. nar: Trước khi trả lời, hãy mở **sổ tay** vụ án và xem lại các manh mối: bảy con hạc với chữ A có chấm, sổ phụ việc của bà Hạnh, thẻ khách bệnh viện của chị Thu Hà, ảnh đội rô-bốt và ảnh 4:47 của Nam, giấy White Crane, dòng đặt giấy trong sổ đặt hàng, mặt trong con hạc thứ bảy, sổ khách của Uỷ ban… Rồi chọn người gấp hạc và manh mối chứng minh điều đó.
4. **accuse `mt_who`**
   - q: Ai là người gấp những con hạc giấy? Manh mối nào chứng minh?
   - whoQ: 1. Người gấp hạc là ai?
   - who: `tuan`, `thuha`, `nam`, `vy` · culprit: `vy`
   - evid: cả 15 manh mối, theo thứ tự tìm thấy: `mt_crane7`, `mt_card`, `mt_luc`, `mt_schedule`, `mt_cranes`, `mt_worklist`, `mt_pass`, `mt_robot`, `mt_photo447`, `mt_paper`, `mt_order`, `mt_inside`, `mt_visitors`, `mt_plan`, `mt_helmet`
   - ev: `mt_visitors`, `mt_photo447`
   - whyWho:
     - `tuan`: Sổ phụ việc của bà Hạnh ghi hôm khu vui chơi, anh Tuấn phụ tiệm từ 7 giờ sáng tới 6 giờ chiều: anh không thể đặt con hạc THE ở kệ phần thưởng. Chữ A trên bảng giá của anh có gạch ngang, không có chấm. Cô Kim còn thấy người đặt hạc sáng nay nhỏ nhắn, còn anh Tuấn thì rất cao.
     - `thuha`: Thẻ khách bệnh viện ghi chị Thu Hà ở bệnh viện tới 12:40, mà con hạc SHOPS được tìm thấy ở bảo tàng lúc 12:30. Ở rạp Sao Mai, chị tới lúc 9:15, sau khi con hạc đã được tìm thấy. Chữ A trong sổ của chị có gạch ngang. Tóc chị ngắn, không giống bạn gái tóc dài trong ảnh 4:47.
     - `nam`: Ảnh đội rô-bốt lúc 9:50: sáng Tết Nam ở câu lạc bộ rô-bốt, cách chợ cả cây số, nên không thể đặt con hạc ON lên mái lán. Ảnh 4:47 do chính Nam chụp. Chữ A trong dòng “NAM” ở sổ đặt hàng có gạch ngang.
   - whyEv: Manh mối này chưa chỉ thẳng tới một người cụ thể. Hãy tìm manh mối cho thấy chính nét chữ của một người giống chữ trên hạc, hoặc cho thấy chính người đó đang gấp hạc.
   - whyE:
     - `mt_crane7`: Con hạc thứ bảy cho biết người gấp hạc muốn bạn tới phiên họp, nhưng chưa cho biết người đó là ai.
     - `mt_card`: Danh thiếp nói về Khang và Công ty Quách Phát, không nói về người gấp hạc.
     - `mt_luc`: Lời khai của Lực nói về Khang, không nói về người gấp hạc.
     - `mt_schedule`: Lịch phát sóng phá chứng cứ ngoại phạm của Khang, không nói về người gấp hạc.
     - `mt_cranes`: Bảy con hạc cho biết nét chữ đặc biệt (chữ A có chấm), nhưng phải so với chữ của một người cụ thể mới biết là ai.
     - `mt_worklist`: Sổ phụ việc giúp loại anh Tuấn, nhưng không cho biết ai là người gấp hạc.
     - `mt_pass`: Thẻ khách bệnh viện giúp loại chị Thu Hà, nhưng không cho biết ai là người gấp hạc.
     - `mt_robot`: Ảnh đội rô-bốt giúp loại Nam, nhưng không cho biết ai là người gấp hạc.
     - `mt_paper`: Giấy White Crane cho biết sáu con hạc được gấp bằng giấy của hiệu sách ông Thanh. Người mua là “một cô bé ít nói, tóc dài”, nhưng ông Thanh không biết tên.
     - `mt_order`: Dòng đặt giấy viết chữ A có chấm, nhưng không ký tên. Phải có một chữ viết có tên để so.
     - `mt_inside`: Mặt trong con hạc thứ bảy cho biết người gấp hạc lấy được giấy của Công ty Quách Phát. Một gợi ý mạnh, nhưng chưa nêu tên ai.
     - `mt_plan`: Bản kế hoạch nói về Khang và Quách Phát, không nói về người gấp hạc.
     - `mt_helmet`: Ảnh chiếc mũ bảo hiểm nói về Khang và những lời chê bịa đặt, không nói về người gấp hạc.
   - why: Đúng rồi! Người gấp hạc là Vy. Trong sổ khách của Uỷ ban, Vy tự viết tên mình bằng mực xanh, chữ in hoa: QUACH TUONG VY. Chữ A có một dấu chấm nhỏ ở giữa, giống hệt chữ A trên bảy con hạc và trên dòng đặt giấy White Crane sáng nay. Trong ảnh 4:47 của Nam, bạn gái tóc dài đang gấp hạc có chiếc cặp hồng treo ngôi sao giấy, chính là cặp của Vy. Vy có mặt ở mọi nơi có hạc: khu vui chơi, nhà hàng, bảo tàng, chợ Tết, rạp chiếu phim, và sáng Chủ nhật nào cũng ở hiệu sách ngay cạnh nhà Lan. Vy là con gái ông Quách, nên con hạc thứ bảy mới được gấp bằng giấy của công ty bố bạn ấy.
5. nar: Cả sảnh im lặng. Vy từ từ đứng dậy, hai tay ôm chặt chiếc cặp hồng. Mắt bạn ấy đỏ hoe, nhưng lần đầu tiên, Vy nhìn thẳng vào bạn.
6. say vy: **Yes. It’s me. I fold the cranes.** / Ừ. Là tớ. Tớ gấp những con hạc.
7. say vy: **Every evening, my dad talks on the phone with Khang. The bakery, the restaurant, the market, the cinema… I hear everything.** / Dạo trước, tối nào bố tớ cũng nói chuyện điện thoại với Khang. Tiệm bánh, nhà hàng, chợ, rạp chiếu phim… Tớ nghe thấy hết.
8. say vy: **I love my dad. But I love the old shops too. I want to tell him, but I can’t. I’m shy, and I’m afraid.** / Tớ thương bố. Nhưng tớ cũng thương những cửa hàng cũ. Tớ muốn nói với bố, mà không nói được. Tớ nhút nhát, và tớ sợ.
9. say vy: **So I write on cranes. You’re a good detective. I know you can find the truth.** / Nên tớ viết lên những con hạc. Cậu là một thám tử giỏi. Tớ biết cậu tìm ra được sự thật.
10. vocab `truth`, `brave`
11. say vy: **This morning, there isn’t any White Crane paper at home, and Mr. Thanh’s shop is closed. So I fold a page from my dad’s desk. I’m sorry.** / Sáng nay ở nhà hết giấy White Crane, hiệu sách ông Thanh lại chưa mở cửa. Nên tớ gấp một tờ giấy trên bàn làm việc của bố. Tớ xin lỗi.
12. say tuan: **And the first crane, SAVE, at Grandma’s window?** / Còn con hạc đầu tiên, SAVE, ở cửa sổ phòng bà thì sao?
13. say vy: **On Sundays I buy paper at Mr. Thanh’s bookshop. That morning, next to Grandma’s window, I hear: “Quach Phat wants our house.” I want to help.** / Chủ nhật nào tớ cũng mua giấy ở hiệu sách ông Thanh. Sáng hôm ấy, đứng cạnh cửa sổ phòng bà, tớ nghe thấy: “Quách Phát muốn mua nhà mình.” Tớ muốn giúp.
14. say thuha: **And the little crane on my draft in the library?** / Thế còn con hạc nhỏ trên bản nháp của chị ở thư viện?
15. say vy: **Sorry, Thu Ha. I’m at the next table, and I draw it. I want you to write about the old shops.** / Em xin lỗi chị Thu Hà. Em ngồi ở bàn bên cạnh, và em vẽ nó. Em muốn chị viết về những cửa hàng cũ.
16. say me: **And at Bach Dang Lake, at Tet, there’s a white crane with no words on it. Is it yours too?** / Còn ở hồ Bạch Đằng hôm Tết, có một con hạc trắng chưa viết chữ. Cũng là của cậu à?
17. say vy: **Yes. I want to write on it, but then I see you, and I’m very shy. So I go away fast!** / Ừ. Tớ định viết lên đó, nhưng rồi tớ thấy cậu, mà tớ nhút nhát lắm. Thế là tớ đi thật nhanh!
18. nar: Lan chạy tới ôm chầm lấy Vy. Phong gãi đầu, lần đầu tiên chẳng biết nói gì. Chị Thu Hà khẽ lau mắt.
19. say lan: **Vy… thank you. You’re so brave.** / Vy ơi… cảm ơn cậu. Cậu dũng cảm lắm.
20. say long: **It isn’t easy to speak against your own family. Vy, you’re braver than many adults.** / Dám nói ngược lại chính gia đình mình là điều không dễ. Vy, cháu còn dũng cảm hơn nhiều người lớn.
21. **write `mt_w_brave`** — Viết vào sổ tay điều cả đội nghĩ về Vy. Viết câu: “Vy rất dũng cảm.” (words: brave)
    model: **Vy is very brave.**
    accepted:
    - `{Vy is|Vy’s|She is|She’s} {very |really |so |}brave{| , Lan}.`
    - `{Lan, |}{Vy is|Vy’s|she is|she’s} {very |really |so |}brave.`
22. say vy: **Detective… can you tell my dad? I can’t do it alone.** / Thám tử… cậu nói với bố tớ được không? Một mình tớ không làm được.
23. say me: **We can do it together, Vy. Let’s go to the meeting.** / Mình cùng làm, Vy. Vào họp thôi.
24. flag `mt_vy_truth`

idle: say lan: **The meeting starts at four. Are you ready, detective?** / Bốn giờ là họp rồi. Cậu sẵn sàng chưa, thám tử?

#### `mt_diep` — npc `diep`, nhãn “Bà Diệp, Chủ tịch Uỷ ban” (10.4, 2.2), phòng `mt_meeting`, thing when `['ch>=4']`
**Beat `mt_meeting_open`** — when `['ch>=4', 'flag:mt_vy_truth']`
1. nar: 4 giờ đúng. Phòng họp chật kín người dân phố Bạch Đằng. Bà Diệp, Chủ tịch Uỷ ban phường, ngồi ở đầu bàn. Ông Quách ngồi bên phải bà, tập tài liệu trước mặt. Vy ngồi cạnh bạn, tay nắm chặt một con hạc giấy trắng.
2. say diep: **Good afternoon, everybody. Today we have one question: can Quach Phat Company build a shopping centre on Bach Dang Street?** / Xin chào mọi người. Hôm nay chúng ta có một câu hỏi: Công ty Quách Phát có được xây trung tâm thương mại trên phố Bạch Đằng không?
3. say quach: **Thank you, Mrs. Diep. The old shops are dangerous. There are accidents every month: Mr. Tu’s stairs, Mrs. Nam’s box, the cinema’s cable.** / Cảm ơn bà Diệp. Những cửa hàng cũ rất nguy hiểm. Tháng nào cũng có tai nạn: cầu thang của bác Tư, thùng hàng của bà Năm, dây điện của rạp chiếu phim.
4. stmt `quach_accident`
5. say quach: **And customers don’t like the old shops. Look at all the bad reviews of the bakery!** / Mà khách hàng cũng không thích những cửa hàng cũ. Cứ xem bao nhiêu lời chê tiệm bánh kia!
6. stmt `quach_reviews`
7. say diep: **Thank you, Mr. Quach. Now, Mr. Long and the young detective have some questions, and some proof.** / Cảm ơn ông Quách. Bây giờ, bác Long và thám tử nhỏ có vài câu hỏi, và vài bằng chứng.
8. say long: **Detective, please show them.** / Thám tử, cháu trình bày đi.
9. **contra `mt_contra_accident`**
   q: Ông Quách nói một điều không đúng. Chọn lời khai đó và chứng cứ bác bỏ nó.
   stmts: `quach_good`, `quach_accident`, `tuan_bakery`, `thanh_girl` · evid: `mt_luc`, `mt_card`, `mt_schedule`, `mt_paper`, `mt_worklist`, `mt_photo447`
   stmt: `quach_accident` · ev: `mt_luc`, `mt_card`, `mt_schedule` · words: schedule, pay
   why: *Đó không phải tai nạn! Lời khai của Lực: Khang trả tiền để Lực gây chuyện ở các sạp không chịu dọn đi (dây buộc thùng hàng của bà Năm bị cắt). Tấm danh thiếp của Khang rơi ở hẻm sau khi hắn chạy trốn sau vụ nhà hàng bác Tư, nơi hắn bày bẫy ở cầu thang kho. Và ở rạp Sao Mai, Khang nói dối là ở nhà xem bóng đá, nhưng lịch phát sóng ghi trận đấu bị hoãn: hắn chính là người cắt dây điện. Những “tai nạn” ấy đều do một người cố ý gây ra. (Chọn một trong ba manh mối ấy đều đúng.)*
10. say tu: **It isn’t an accident! My leg is OK now, but the trap on my stairs is real.** / Không phải tai nạn đâu! Chân tôi giờ lành rồi, nhưng cái bẫy ở cầu thang nhà tôi là thật.
11. **contra `mt_contra_reviews`**
    q: Còn một lời nữa của ông Quách không đúng. Chọn lời khai đó và chứng cứ bác bỏ nó.
    stmts: `quach_good`, `quach_reviews`, `kim_bookshop`, `nam_club` · evid: `mt_helmet`, `mt_paper`, `mt_pass`, `mt_order`
    stmt: `quach_reviews` · ev: `mt_helmet` · words: review, helmet
    why: *Những lời chê không phải của khách hàng! Anh Sang kể có một người đội mũ bảo hiểm to màu đen, dán ngôi sao đỏ, trả 100.000 đồng cho mỗi lời chê. Ảnh công an chụp đồ của Khang có đúng chiếc mũ ấy, cùng xấp thiệp vàng và phong bì “100,000”. Khang trả tiền để người ta chê bịa các cửa hàng cũ.*
12. say hanh: **Bad reviews from a man in a helmet, not from my customers!** / Lời chê là của một gã đội mũ bảo hiểm, đâu phải của khách nhà tôi!
13. **order `mt_ord_present`** — Xếp lại câu kết của bạn: “Khang gây chuyện, và anh ta làm cho Quách Phát.” → **Khang makes trouble, and he works for Quach Phat.** (extra: `but`; words: trouble)
14. say diep: **Mr. Quach? What do you say?** / Ông Quách? Ông nói sao?
15. nar: Ông Quách ngồi lặng một lúc lâu. Bạn đặt lên bàn tờ giấy màu kem của con hạc thứ bảy, mặt có chữ hướng lên: “Khang, please talk to the old shops again… Be polite! Don’t make any trouble. — Q.”
16. say quach: **This is my note to Khang: “Be polite! Don’t make any trouble.” Where does it come from?** / Đây là lời dặn của tôi gửi Khang: “Lịch sự! Đừng gây chuyện.” Sao nó lại ở đây?
17. nar: Vy đứng dậy, đặt con hạc giấy trong tay lên bàn, ngay trước mặt bố.
18. say vy: **From me, Dad. I fold the cranes. Please… save the old shops.** / Từ con đấy, bố ạ. Con gấp những con hạc. Bố ơi… bố hãy cứu những cửa hàng cũ.
19. **mcq `mt_q_why`** (words: daughter, truth)
    Q: Why does Vy leave the cranes for the detective?
    - ✔ Because she loves the old shops, and she knows the detective can find the truth.
    - ✘ Because she wants a shopping centre. — *Ngược lại! Vy thương những cửa hàng cũ và không thích kế hoạch trung tâm thương mại của bố.*
    - ✘ Because Khang pays her. — *Không ai trả tiền cho Vy. Bạn ấy để lại hạc giấy vì thương phố cũ, và tin thám tử sẽ tìm ra sự thật.*
20. flag `mt_meeting`

idle: say diep: **Please sit down, everybody. The meeting starts at four.** / Mọi người ngồi xuống nhé. Bốn giờ cuộc họp bắt đầu.

#### `mt_quach4` — npc `quach`, nhãn “Ông Quách” (12.6, 2.3), phòng `mt_meeting`, thing when `['ch>=4']`
idle: nar: Ông Quách ngồi im, mắt nhìn con hạc giấy trên bàn.

#### `mt_hanh4` — npc `hanh`, nhãn “Bà Hạnh” (7.6, 5.8), phòng `mt_meeting`, thing when `['ch>=4']`
idle: say hanh: **I’m old, but I’m not afraid. My bakery has fifty years of stories.** / Bà già rồi, nhưng bà không sợ. Tiệm bánh của bà có năm mươi năm chuyện kể.

#### `mt_tu4` — npc `tu`, nhãn “Bác Tư” (10.0, 5.8), phòng `mt_meeting`, thing when `['ch>=4']`
idle: say tu: **My leg is OK now. The stick is only for the stairs!** / Chân bác lành rồi. Cây gậy chỉ để leo cầu thang thôi!

#### `mt_banam4` — npc `banam`, nhãn “Bà Năm” (13.0, 5.8), phòng `mt_meeting`, thing when `['ch>=4']`
idle: say banam: **My wrist is OK now, and my banh chung stall is still in the old market.** / Cổ tay bà khỏi rồi, sạp bánh chưng của bà vẫn ở chợ cũ.

---
## 7. Lời khai (`C.statements`)

Lời khai có giờ viết bằng số (7:30, 8:00…) để hiện trong sổ tay khi làm thử thách xếp giờ `mt_time_morning`.

| Mã | Ai | EN | VI |
|---|---|---|---|
| `lan_morning` | lan | At 8:10 a.m. I come to your house with the newspaper. There’s a paper crane on your step. | 8 giờ 10 sáng tớ sang nhà cậu với tờ báo. Trên bậc cửa nhà cậu có một con hạc giấy. |
| `tuan_bakery` | tuan | On the day of the fun park, I’m at the bakery all day, from 7:00 a.m. to 6:00 p.m. | Thứ Bảy hôm khu vui chơi, anh ở tiệm bánh cả ngày, từ 7 giờ sáng tới 6 giờ chiều. |
| `thuha_hosp` | thuha | On the museum day, I’m at the hospital all morning. I get to the museum at 12:50. | Hôm đi bảo tàng, chị ở bệnh viện cả buổi sáng. 12 giờ 50 chị mới tới bảo tàng. |
| `nam_club` | nam | On the day of the Tet market, I’m not at the market. I’m at the robot club. | Sáng hôm chợ Tết, tớ không ở chợ. Tớ ở câu lạc bộ rô-bốt. |
| `kim_bookshop` | cokim | At 7:30 a.m., a small person in a long raincoat is at Mr. Thanh’s door. The person is writing something. | 7 giờ 30 sáng, có một người nhỏ nhắn mặc áo mưa dài ở cửa hiệu sách ông Thanh. Người đó đang viết gì đó. |
| `kim_step` | cokim | At 7:40 a.m., the person puts something on the detective’s step and goes away fast. The raincoat has a big hood, so I can’t see the face. | 7 giờ 40 sáng, người đó đặt thứ gì đó lên bậc cửa nhà thám tử rồi đi thật nhanh. Áo mưa có mũ trùm to, nên cô không thấy mặt. |
| `thanh_girl` | thanh | Only one customer buys White Crane paper: a quiet girl with long hair. She always comes on Sunday mornings, at 7:30, and she never says her name. | Chỉ có một khách mua giấy White Crane: một cô bé ít nói, tóc dài. Sáng Chủ nhật nào cô bé cũng đến lúc 7 giờ 30, và chẳng bao giờ nói tên. |
| `thanh_order` | thanh | I open at 8:00 a.m. At 8:00 this morning, there’s a new line in my order book, with no name. | Ông mở cửa lúc 8 giờ sáng. 8 giờ sáng nay, trong sổ đặt hàng có một dòng mới, không ghi tên. |
| `sang_helmet` | sang | A man in a big helmet pays me for bad reviews. His helmet is black, with a red star sticker on it. I never see his face. | Một người đàn ông đội mũ bảo hiểm to trả tiền cho anh viết lời chê. Mũ của ông ta màu đen, có hình dán ngôi sao đỏ. Anh chưa bao giờ thấy mặt ông ta. |
| `quach_good` | quach | A shopping centre is bigger, cleaner and more modern than the old shops. | Trung tâm thương mại to hơn, sạch hơn và hiện đại hơn những cửa hàng cũ. |
| `quach_khang` | quach | Khang isn’t in my company. And my company never makes trouble for anybody. | Khang không làm cho công ty tôi. Và công ty tôi không bao giờ gây chuyện với ai cả. |
| `quach_accident` | quach | The old shops are dangerous. There are accidents every month: Mr. Tu’s stairs, Mrs. Nam’s box, the cinema’s cable. | Những cửa hàng cũ rất nguy hiểm. Tháng nào cũng có tai nạn: cầu thang của bác Tư, thùng hàng của bà Năm, dây điện của rạp chiếu phim. |
| `quach_reviews` | quach | Customers don’t like the old shops. Look at all the bad reviews of the bakery! | Khách hàng không thích những cửa hàng cũ. Cứ xem bao nhiêu lời chê tiệm bánh kia! |

*(Lời khai đúng sự thật: tất cả, trừ `quach_khang`, `quach_accident`, `quach_reviews`. `quach_good` là ý kiến, không sai, dùng làm lời khai “nhiễu” trong ba thử thách `contra`. Ông Quách thật lòng tin lời Khang: ông không biết Khang gây chuyện, nên lời ông sai mà không phải ông cố tình nói dối; ở cuối vụ ông nhận ra.)*

---

## 8. Manh mối (`C.clues`) — 15 cái

Ba manh mối đầu của Bảng điều tra là **bản sao** manh mối của Vụ 4, 6, 7, với mã mới; `desc`, `descVi`, `where` chép **đúng nguyên văn** từ `cases/recipe/data.js` (`rc_card`), `cases/tet/data.js` (`tt_luc`), `cases/film/data.js` (`fm_schedule`).

| Mã | en / vi | desc (EN) | descVi | where | Tìm ở |
|---|---|---|---|---|---|
| `mt_crane7` | the seventh crane / con hạc thứ bảy | A paper crane on the detective’s step on Saturday morning. Its paper is thick and cream, not white. Blue capital letters: TODAY · 4 P.M. · TOWN HALL. | Một con hạc giấy trên bậc cửa nhà thám tử, sáng thứ Bảy. Giấy dày, màu kem, không phải màu trắng. Chữ in hoa mực xanh: TODAY · 4 P.M. · TOWN HALL (Hôm nay · 4 giờ chiều · Uỷ ban). | Bach Dang Street | `mt_step_look` |
| `mt_card` | a copy of Khang’s business card / bản sao danh thiếp của Khang | QUACH PHAT COMPANY · Khang · Assistant. The man in the black cap drops this card in the back lane. | QUACH PHAT COMPANY · Khang · Assistant (Công ty Quách Phát · Khang · Trợ lý). Người đội mũ đen đánh rơi tấm thiếp này ở hẻm sau. | Back lane | `mt_pin_card_look` |
| `mt_luc` | a copy of Luc’s words / bản sao lời khai của Lực | Khang pays me money. He says: make trouble for the shops that don’t want to go. | Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi. | Behind the Stall | `mt_pin_luc_look` |
| `mt_schedule` | a copy of the real TV schedule / bản sao lịch phát sóng thật | Friday evening, the real programmes. Sport TV, 8:00: the football match is off because of the heavy rain, so there is swimming. Xu Dong TV, 8:00–8:30: Xu Dong Tonight, live, with Mr. Kien. | Tối thứ Sáu, các chương trình thật sự được phát. Sport TV, 8:00: trận bóng bị hoãn vì mưa to, nên chiếu bơi lội. Xu Dong TV, 8:00–8:30: Xu Dong Tonight phát trực tiếp, có ông Kiên. | Cinema Lobby | `mt_pin_tv_look` (doc `mt_tvdoc`) |
| `mt_cranes` | seven paper cranes / bảy con hạc giấy | Seven paper cranes: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET · TODAY 4 P.M. TOWN HALL. All the words are in blue capital letters. In every A, there isn’t a line in the middle: there is a small dot. | Bảy con hạc giấy: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET · TODAY 4 P.M. TOWN HALL. Mọi chữ đều là chữ in hoa mực xanh. Chữ A nào cũng không có gạch ngang ở giữa, mà có một dấu chấm nhỏ. | Investigation Board | `mt_pin_cranes_look` |
| `mt_worklist` | Grandma Hanh’s helpers’ book / sổ phụ việc của bà Hạnh | Hanh’s Bakery, helpers’ book. On the day of the fun park (a Saturday), Tuan is at the bakery from 7:00 a.m. to 6:00 p.m. Lan is at the fun park with her class. | Sổ phụ việc của tiệm bánh bà Hạnh. Thứ Bảy hôm khu vui chơi, anh Tuấn ở tiệm từ 7 giờ sáng tới 6 giờ chiều. Lan đi khu vui chơi cùng lớp. | Bach Dang Street | `mt_hanh_talk` (doc `mt_workbook`) |
| `mt_pass` | Thu Ha’s visitor card / thẻ khách của chị Thu Hà | City Hospital, visitor card. Thu Ha, Bach Dang Street News. Museum day: IN 9:00 a.m., OUT 12:40 p.m. The crane SHOPS is in the museum at 12:30. | Thẻ khách Bệnh viện thành phố. Thu Hà, Báo Phố Bạch Đằng. Ngày đi bảo tàng: VÀO 9:00 sáng, RA 12:40 trưa. Con hạc SHOPS được tìm thấy ở bảo tàng lúc 12:30. | Bach Dang Street | `mt_thuha_talk` |
| `mt_robot` | Nam’s robot team photo / ảnh đội rô-bốt của Nam | Nam’s photo of the robot team: ROBOT CLUB · 9:50 a.m., on the morning of the Tet market. “I’m at the robot club all morning.” The robot club is far from the Tet market. | Ảnh đội rô-bốt của Nam: CÂU LẠC BỘ RÔ-BỐT · 9:50 sáng, sáng hôm chợ Tết. “Cả buổi sáng tớ ở câu lạc bộ rô-bốt.” Câu lạc bộ ở xa chợ Tết. | Bach Dang Street | `mt_nam_talk` |
| `mt_photo447` | the 4:47 photo / ảnh 4:47 | A photo from the class camera, at school, one Thursday at 4:47 p.m. In a corner of the trophy room, a girl with long hair and a teal shirt is folding a white paper crane. Next to her there is a pink bag with a paper star on it. | Ảnh trong máy ảnh của lớp, ở trường, một chiều thứ Năm lúc 4:47. Ở góc phòng truyền thống, một bạn gái tóc dài, áo xanh ngọc đang gấp một con hạc giấy trắng. Bên cạnh bạn ấy là một chiếc cặp màu hồng treo một ngôi sao giấy. | Bach Dang Street | `mt_nam_talk` |
| `mt_paper` | White Crane paper / giấy White Crane | Mr. Thanh’s last piece of White Crane paper. There is a tiny crane mark in the corner. Six cranes have this mark, but the seventh crane doesn’t. Only Mr. Thanh’s bookshop sells this paper. | Tờ giấy White Crane cuối cùng của ông Thanh. Ở góc có một dấu hình con hạc nhỏ xíu. Sáu con hạc có dấu này, con thứ bảy thì không. Chỉ hiệu sách ông Thanh bán loại giấy này. | Bookshop | `mt_shelf_look` |
| `mt_order` | the new line in the order book / dòng mới trong sổ đặt hàng | A new line in blue ink in Mr. Thanh’s order book, this morning before 8:00: WHITE CRANE PAPER · 2 PACKS · PLEASE! There’s no name. Every A has a dot, like the A on the cranes. | Một dòng mới viết mực xanh trong sổ đặt hàng của ông Thanh, sáng nay trước 8 giờ: WHITE CRANE PAPER · 2 PACKS · PLEASE! (Giấy White Crane · 2 xấp · Làm ơn!). Không có tên. Chữ A nào cũng có chấm, giống chữ A trên những con hạc. | Bookshop | `mt_orderbook_look` (doc `mt_orderdoc`) |
| `mt_inside` | inside the seventh crane / mặt trong con hạc thứ bảy | Inside the seventh crane: Quach Phat Company letter paper. An old note from Mr. Quach to Khang: “Please talk to the old shops again. Be polite! Don’t make any trouble.” | Mặt trong con hạc thứ bảy: giấy viết thư của Công ty Quách Phát. Một lời dặn cũ ông Quách gửi Khang (viết từ trước khi Khang bị bắt): “Hãy nói chuyện lại với những cửa hàng cũ. Lịch sự! Đừng gây chuyện.” | Bach Dang Street | cuối chương 2 (doc `mt_insidedoc`) |
| `mt_visitors` | the town hall visitor book / sổ khách của Uỷ ban | The visitor book of the town hall. At 2:10 p.m.: Mr. Quach, and under his name, in blue capital letters: QUACH TUONG VY (6B), with my dad. The A in QUACH has a dot. | Sổ khách của Uỷ ban. Lúc 2:10 chiều: ông Quách, và ngay dưới tên ông, bằng chữ in hoa mực xanh: QUACH TUONG VY (6B), đi cùng bố. Chữ A trong QUACH có một dấu chấm. | Town Hall Lobby | `mt_vbook_look` (doc `mt_vdoc`) |
| `mt_plan` | Quach Phat’s plan / kế hoạch của Quách Phát | Quach Phat’s plan for the town hall. A list of old shops: Tu’s Kitchen, Mrs. Nam’s stall, Sao Mai Cinema, Hanh’s Bakery, Thanh’s Bookshop, Kim’s Tea. Every answer is NO. Who visits them? “Khang, our assistant.” | Bản kế hoạch Quách Phát nộp cho Uỷ ban. Danh sách các cửa hàng cũ: nhà hàng Bếp nhà Tư, sạp bà Năm, rạp Sao Mai, tiệm bánh bà Hạnh, hiệu sách ông Thanh, quán trà cô Kim. Câu trả lời nào cũng là KHÔNG. Ai tới gặp họ? “Khang, trợ lý của chúng tôi.” | Records Room | `mt_file_look` (doc `mt_plandoc`) |
| `mt_helmet` | the police photo of Khang’s things / ảnh công an chụp đồ của Khang | A police photo of Khang’s things: a big black helmet with a red star sticker, some yellow cards with no words, and envelopes. On every envelope: 100,000. | Ảnh công an chụp đồ của Khang: một chiếc mũ bảo hiểm to màu đen dán hình ngôi sao đỏ, mấy tấm thiệp vàng chưa viết chữ, và những chiếc phong bì. Phong bì nào cũng ghi: 100.000. | Records Room | `mt_long_photo` |

*(Manh mối có giờ dạng số (`mt_schedule`, `mt_worklist`, `mt_pass`, `mt_robot`, `mt_photo447`, `mt_order`, `mt_visitors`) sẽ hiện trong sổ tay ở các bước xếp giờ; không ảnh hưởng đáp án.)*
*(`mt_photo447` không mâu thuẫn Vụ 9 `trophy`: ghi chú `tr_crane_girl` của vụ ấy chỉ hỏi “Bạn ấy là ai?”. Ở đây Nam tự đưa tấm ảnh trong máy ảnh của lớp; người chưa chơi `trophy` vẫn hiểu đầy đủ.)*

---

## 9. Tài liệu (`C.docs`)

**`mt_notice`** — kind `notice`, title: BACH DANG WARD PEOPLE’S COMMITTEE — A MEETING FOR EVERYBODY
- Saturday, 4:00 p.m., in the meeting room of the Town Hall. / Thứ Bảy, 4 giờ chiều, tại phòng họp của Uỷ ban.
- The question: Can Quach Phat Company build a shopping centre on Bach Dang Street? / Câu hỏi: Công ty Quách Phát có được xây trung tâm thương mại trên phố Bạch Đằng không?
- Everybody on Bach Dang Street can come and speak. / Mọi người trên phố Bạch Đằng đều được đến và phát biểu.
- Please bring your ideas, and your proof. / Xin mang theo ý kiến, và bằng chứng của mình.
- Mrs. Diep, Chairwoman of the Committee / Bà Diệp, Chủ tịch Uỷ ban
*(vi: dòng đầu “UỶ BAN NHÂN DÂN PHƯỜNG BẠCH ĐẰNG — CUỘC HỌP CHO MỌI NGƯỜI”.)*

**`mt_tvdoc`** — **chép đúng nguyên văn** tài liệu `fm_schedule` của `cases/film/data.js` (cùng title, kind `table`, head, rows, vi), chỉ đổi mã:
title: FRIDAY EVENING ON TV — THE REAL PROGRAMMES (from the TV channels) · head: Time · Channel · Programme

| Time | Channel | Programme |
|---|---|---|
| 7:00 – 7:30 p.m. | Kids TV | Robot Max (cartoon) |
| 7:30 – 8:30 p.m. | Channel 1 | Happy Kitchen: spring rolls |
| 8:00 – 8:30 p.m. | Xu Dong TV | Xu Dong Tonight (LIVE). Guest: Mr. Kien, Sao Mai Cinema |
| 8:00 p.m. | Sport TV | Football: Hai Duong – Nam Dinh. OFF: heavy rain in Nam Dinh. No match tonight. |
| 8:00 – 8:30 p.m. | Sport TV | Swimming: the fastest swimmers |
| 8:30 – 9:00 p.m. | Sport TV | Sport news |

vi: TỐI THỨ SÁU TRÊN TV — CÁC CHƯƠNG TRÌNH THẬT (do các kênh gửi) · Cột: Giờ · Kênh · Chương trình · 7:00–7:30 — Kids TV — Robot Max (phim hoạt hình) · 7:30–8:30 — Channel 1 — Bếp Vui: nem rán · 8:00–8:30 — Xu Dong TV — Xu Dong Tonight (TRỰC TIẾP). Khách mời: ông Kiên, rạp Sao Mai · 8:00 — Sport TV — Bóng đá: Hải Dương – Nam Định. HOÃN: mưa to ở Nam Định. Tối nay không có trận đấu. · 8:00–8:30 — Sport TV — Bơi lội: những người bơi nhanh nhất · 8:30–9:00 — Sport TV — Tin thể thao

**`mt_list`** — kind `card`, title: PHONG’S LIST: WHO FOLDS THE CRANES?
- 1. Tuan: He folds white cake boxes every day. / Anh Tuấn: ngày nào anh cũng gấp hộp bánh bằng bìa trắng.
- 2. Thu Ha: She always takes photos of the cranes. She has a blue pen. / Chị Thu Hà: lúc nào chị cũng chụp ảnh những con hạc. Chị có bút mực xanh.
- 3. Nam: He is always near the cranes with his camera. / Nam: lúc nào cũng ở gần những con hạc với máy ảnh.
- 4. Vy: She always folds paper. She is very quiet. / Vy: lúc nào cũng gấp giấy. Bạn ấy rất ít nói.
- Proof: ??? — Phong / Bằng chứng: ??? — Phong

**`mt_workbook`** — kind `table`, title: HANH’S BAKERY — HELPERS’ BOOK · head: Day · Helper · Time · Notes

| Day | Helper | Time | Notes |
|---|---|---|---|
| every Sunday | Tuan | 7:00 a.m. – 12:00 | Tuan usually helps on Sundays. |
| Saturday (the fun park day) | Tuan | 7:00 a.m. – 6:00 p.m. | All day! Lan is at the fun park with her class. |
| every Monday | — | — | The bakery is closed on Mondays. |

vi: TIỆM BÁNH BÀ HẠNH — SỔ PHỤ VIỆC · Cột: Ngày · Người phụ · Giờ · Ghi chú · Chủ nhật hằng tuần — Tuấn — 7 giờ sáng tới 12 giờ trưa — Tuấn thường phụ tiệm vào Chủ nhật · Thứ Bảy (hôm khu vui chơi) — Tuấn — 7 giờ sáng tới 6 giờ chiều — Cả ngày! Lan đi khu vui chơi cùng lớp · Thứ Hai hằng tuần — (không ai) — Tiệm đóng cửa vào thứ Hai.

**`mt_sales`** — kind `table`, title: THANH’S BOOKSHOP — SALES BOOK: PAPER AND PENS · head: Day · Customer · Things

| Day | Customer | Things |
|---|---|---|
| every Sunday, 8:00 a.m. | the quiet girl with long hair | White Crane paper: 1 pack |
| Tuesday, 4:00 p.m. | Thu Ha | 2 notebooks |
| Wednesday, 5:00 p.m. | Nam (6A) | white A4 paper: 2 packs, for his robots |
| Friday, 4:30 p.m. | Tuan (Hanh’s Bakery) | white card: 50 pieces, for cake boxes |
| Saturday | — | No White Crane paper today. New packs: Monday. |

vi: HIỆU SÁCH ÔNG THANH — SỔ BÁN HÀNG: GIẤY VÀ BÚT · Cột: Ngày · Khách · Món hàng · Sáng Chủ nhật nào cũng vậy, 8 giờ — cô bé ít nói, tóc dài — giấy White Crane: 1 xấp · Thứ Ba, 4 giờ chiều — Thu Hà — 2 cuốn sổ · Thứ Tư, 5 giờ chiều — Nam (6A) — giấy trắng khổ A4: 2 xấp, cho rô-bốt · Thứ Sáu, 4 giờ 30 chiều — Tuấn (tiệm bánh bà Hạnh) — bìa trắng: 50 tấm, để gấp hộp bánh · Thứ Bảy — (không ai) — Hôm nay hết giấy White Crane. Thứ Hai có xấp mới.
*(Ba người kia cũng mua giấy, nhưng không phải giấy White Crane: Nam mua giấy A4 không có dấu hạc, anh Tuấn mua bìa dày. Chỉ “cô bé ít nói” mua giấy White Crane.)*

**`mt_orderdoc`** — kind `table`, title: ORDER BOOK — Can’t find it? Write it here! · head: Day · Order · Name · Ink

| Day | Order | Name | Ink |
|---|---|---|---|
| Wednesday | ROBOT WORLD MAGAZINE, No. 12 | NAM 6A | black |
| Thursday | 5 BLUE PENS | THU HA | blue |
| Saturday, before 8:00 a.m. | WHITE CRANE PAPER · 2 PACKS · PLEASE! | — | blue |

vi: SỔ ĐẶT HÀNG — Không tìm thấy món cần mua? Viết vào đây! · Cột: Ngày · Món đặt · Tên · Mực · Thứ Tư — Tạp chí Thế giới Rô-bốt, số 12 — NAM 6A — mực đen · Thứ Năm — 5 cây bút xanh — THU HA — mực xanh · Thứ Bảy, trước 8 giờ sáng — Giấy White Crane · 2 xấp · Làm ơn! — (không tên) — mực xanh
*(Hình `mt_order` cho thấy nét chữ: chữ A trong NAM, THU HA có gạch ngang; chữ A trong CRANE, PAPER, PACKS có chấm.)*

**`mt_insidedoc`** — kind `notice`, title: QUACH PHAT COMPANY (giấy viết thư màu kem, mặt trong con hạc thứ bảy)
- To: Khang / Gửi: Khang
- Please talk to the old shops on Bach Dang Street again: the bakery, the bookshop and the tea shop. / Hãy nói chuyện lại với những cửa hàng cũ trên phố Bạch Đằng: tiệm bánh, hiệu sách và quán trà.
- Be polite! Don’t make any trouble. / Phải lịch sự! Đừng gây chuyện gì.
- The meeting at the town hall is on Saturday, at 4 p.m. / Cuộc họp ở Uỷ ban vào thứ Bảy, lúc 4 giờ chiều.
- — Q. / — Q.

**`mt_vdoc`** — kind `table`, title: TOWN HALL — VISITOR BOOK · SATURDAY · head: Time · Name · Why are you here?

| Time | Name | Why are you here? |
|---|---|---|
| 1:00 p.m. | Long | the meeting |
| 1:30 p.m. | Thu Ha, Bach Dang Street News | a story about the meeting |
| 2:10 p.m. | Quach, Quach Phat Company | the meeting |
| 2:10 p.m. | QUACH TUONG VY (6B) | with my dad |
| 2:20 p.m. | Hanh and Tuan, Hanh’s Bakery | the meeting, and cakes for everybody! |

vi: UỶ BAN — SỔ KHÁCH · THỨ BẢY · Cột: Giờ · Tên · Bạn đến để làm gì? · 1:00 chiều — Long — dự họp · 1:30 — Thu Hà, Báo Phố Bạch Đằng — viết bài về cuộc họp · 2:10 — Quách, Công ty Quách Phát — dự họp · 2:10 — QUÁCH TƯỜNG VY (6B) — đi cùng bố · 2:20 — Hạnh và Tuấn, tiệm bánh bà Hạnh — dự họp, và mang bánh cho mọi người!
*(Hình/ghi chú cho người dựng: dòng QUACH TUONG VY viết tay mực xanh, chữ A có chấm; các dòng khác chữ thường, chữ A có gạch ngang.)*

**`mt_plandoc`** — kind `table`, title: QUACH PHAT COMPANY — BACH DANG SHOPPING CENTRE — PLAN · PAGE 4: THE OLD SHOPS · head: Shop · Answer · Who visits them?

| Shop | Answer | Who visits them? |
|---|---|---|
| Tu’s Kitchen | NO | Khang, our assistant |
| Mrs. Nam’s banh chung stall | NO | Khang, our assistant |
| Sao Mai Cinema | NO | Khang, our assistant |
| Hanh’s Bakery | NO | Khang, our assistant |
| Thanh’s Bookshop | NO | Khang, our assistant |
| Kim’s Tea | NO | Khang, our assistant |

vi: CÔNG TY QUÁCH PHÁT — TRUNG TÂM THƯƠNG MẠI BẠCH ĐẰNG — KẾ HOẠCH · TRANG 4: NHỮNG CỬA HÀNG CŨ · Cột: Cửa hàng · Câu trả lời · Ai tới gặp họ? · Nhà hàng Bếp nhà Tư — KHÔNG — Khang, trợ lý của chúng tôi · Sạp bánh chưng bà Năm — KHÔNG — Khang… · Rạp Sao Mai — KHÔNG — Khang… · Tiệm bánh bà Hạnh — KHÔNG — Khang… · Hiệu sách ông Thanh — KHÔNG — Khang… · Quán trà cô Kim — KHÔNG — Khang, trợ lý của chúng tôi

**`mt_cranetable`** — kind `table`, title: THE CRANES AND THE FOUR NAMES (sổ tay của Phong và thám tử) · head: Crane · Where? · Tuan · Thu Ha · Nam · Vy

| Crane | Where? | Tuan | Thu Ha | Nam | Vy |
|---|---|---|---|---|---|
| SAVE | Grandma Hanh’s window, Sunday morning | here | here | ? | next door? (bookshop, Sundays, 7:30) |
| THE | the fun park | NO: at the bakery all day | here | here | here |
| OLD | Tu’s Kitchen | ? | ? | ? | here, lunch with her dad |
| SHOPS | the museum, 12:30 | ? | NO: at the hospital | here | here |
| ON | the Tet market | ? | here | NO: at the robot club | here |
| BACH DANG STREET | Sao Mai Cinema | ? | NO: she comes at 9:15 | here | here |
| TODAY 4 P.M. TOWN HALL | your step, 7:40 | ? | ? | ? | ? |

vi: NHỮNG CON HẠC VÀ BỐN CÁI TÊN · Cột: Hạc · Ở đâu? · Tuấn · Thu Hà · Nam · Vy · SAVE — cửa sổ phòng bà Hạnh, sáng Chủ nhật — có mặt — có mặt — ? — ngay bên cạnh? (hiệu sách, sáng Chủ nhật 7:30) · THE — khu vui chơi — KHÔNG: ở tiệm bánh cả ngày — có mặt — có mặt — có mặt · OLD — nhà hàng Bếp nhà Tư — ? — ? — ? — có mặt, ăn trưa với bố · SHOPS — bảo tàng, 12:30 — ? — KHÔNG: ở bệnh viện — có mặt — có mặt · ON — chợ Tết — ? — có mặt — KHÔNG: ở câu lạc bộ rô-bốt — có mặt · BACH DANG STREET — rạp Sao Mai — ? — KHÔNG: 9:15 chị mới tới — có mặt — có mặt · TODAY 4 P.M. TOWN HALL — bậc cửa nhà bạn, 7:40 — ? — ? — ? — ?
*(Đúng với ghi chú các vụ trước: Vụ 2 có Tuấn, chị Thu Hà; Vụ 3 có chị Thu Hà, Nam, Vy, không có Tuấn; Vụ 4 có Vy ăn trưa với bố; Vụ 5 có Nam, Vy, chị Thu Hà tới 12:50; Vụ 6 có Vy, chị Thu Hà, Nam ở câu lạc bộ; Vụ 7 có Nam, Vy, anh Tuấn không có mặt, chị Thu Hà tới 9:15. Cột Vy là cột duy nhất không có chữ NO.)*

**`mt_letter`** — kind `notice`, title: THE TOKYO YOUNG ROBOT CONTEST (thư từ Tokyo, Nhật Bản, ở cảnh cuối)
- Dear Xu Dong Detective Team, / Đội thám tử Xứ Đông thân mến,
- We know about you from the newspaper. / Chúng tôi biết các bạn qua báo.
- This summer, there is a big robot contest in Tokyo. Young robot teams from many countries are coming. / Hè này, ở Tokyo có một cuộc thi rô-bốt lớn. Các đội rô-bốt nhỏ tuổi từ nhiều nước sẽ đến.
- But strange things are happening to our robots at night. / Nhưng những chuyện lạ đang xảy ra với rô-bốt của chúng tôi vào ban đêm.
- We need some good detectives. Please come, and please bring your robot fan, Nam! / Chúng tôi cần vài thám tử giỏi. Hãy đến nhé, và nhớ mang theo bạn mê rô-bốt của các bạn, Nam!
- See you in Tokyo! — The Tokyo Young Robot Contest / Hẹn gặp ở Tokyo! — Ban tổ chức Cuộc thi Rô-bốt Nhỏ tuổi Tokyo

---
## 10. Từ vựng chính (`C.vocab`) — 46 từ

Mỗi từ được dạy bằng một bước `vocab` (cột “dạy ở”), và hầu hết được dùng lại trong `words` của thử thách (cột cuối). Từ đã dạy ở vụ trước (schedule, alibi, proof, customer, robot, review…) được dạy lại trong vụ này vì đây là bài ôn tập Unit 1–7.

| id | en | IPA | vi | ví dụ (EN — VI) | dạy ở | dùng trong thử thách |
|---|---|---|---|---|---|---|
| `meeting` | meeting | /ˈmiːtɪŋ/ | cuộc họp | The meeting starts at four o’clock. — Cuộc họp bắt đầu lúc bốn giờ. (forms: meetings) | intro | mt_q_notice |
| `town_hall` | town hall | /ˌtaʊn ˈhɔːl/ | Uỷ ban (trụ sở chính quyền phường) | The town hall is at the end of Bach Dang Street. — Uỷ ban ở cuối phố Bạch Đằng. (forms: town halls) | intro | mt_q_notice, mt_ord_way |
| `committee` | committee | /kəˈmɪti/ | uỷ ban, ban (nhóm người quyết định việc chung) | The committee says yes or no to the plan. — Uỷ ban quyết định đồng ý hay không với kế hoạch. (forms: committees) | intro | mt_q_notice |
| `shopping_centre` | shopping centre | /ˈʃɒpɪŋ ˌsentə/ | trung tâm thương mại | A shopping centre is big and modern. — Trung tâm thương mại to và hiện đại. (forms: shopping centres) | intro | mt_fill_more, mt_q_vy |
| `paper_crane` | paper crane | /ˌpeɪpə ˈkreɪn/ | hạc giấy | There’s a paper crane on the step. — Có một con hạc giấy trên bậc cửa. (forms: paper cranes) | mt_step_look | mt_q_crane7, mt_w_fold, mt_q_photo, mt_read_table |
| `capital_letter` | capital letter | /ˌkæpɪtl ˈletə/ | chữ in hoa | The words on the cranes are in capital letters. — Chữ trên những con hạc là chữ in hoa. (forms: capital letters) | mt_step_look | mt_q_crane7, mt_q_menu |
| `fold` | fold | /fəʊld/ | gấp (giấy) | Vy folds a crane in one minute. — Vy gấp một con hạc trong một phút. (forms: folds, folding) | mt_step_look | mt_w_fold |
| `customer` | customer | /ˈkʌstəmə/ | khách hàng | There aren’t any customers today. — Hôm nay chẳng có khách hàng nào. (forms: customers) | mt_lan1_talk | mt_q_lan, mt_fill_any, mt_q_thanh |
| `board` | board | /bɔːd/ | tấm bảng (Bảng điều tra) | There are three red strings on the board. — Có ba sợi chỉ đỏ trên tấm bảng. (forms: boards) | mt_pin_card_look | mt_fill_there |
| `business_card` | business card | /ˈbɪznəs kɑːd/ | danh thiếp | Khang’s business card says “Assistant”. — Danh thiếp của Khang ghi “Trợ lý”. (forms: business cards) | mt_pin_card_look | mt_q_card, mt_contra_khang |
| `assistant` | assistant | /əˈsɪstənt/ | trợ lý | Khang is an assistant at Quach Phat Company. — Khang là trợ lý ở Công ty Quách Phát. (forms: assistants) | mt_pin_card_look | mt_q_card, mt_read_plan, mt_contra_khang |
| `copy` | copy | /ˈkɒpi/ | bản sao; sao chép | Here is a copy of the card. — Đây là bản sao tấm thiếp. (forms: copies) | mt_pin_card_look | mt_q_card |
| `pay` | pay | /peɪ/ | trả tiền | Khang pays Luc to make trouble. — Khang trả tiền cho Lực để gây chuyện. (forms: pays, paying) | mt_pin_luc_look | mt_q_luc, mt_ord_luc, mt_contra_accident |
| `trouble` | trouble | /ˈtrʌbl/ | rắc rối (make trouble = gây chuyện) | Somebody makes trouble for the old shops. — Có người gây chuyện cho những cửa hàng cũ. | mt_pin_luc_look | mt_q_luc, mt_ord_luc, mt_w_one, mt_ord_present, mt_time_khang |
| `schedule` | TV schedule | /ˌtiː ˈviː ˈʃedjuːl/ | lịch phát sóng | The TV schedule shows the real programmes. — Lịch phát sóng cho biết các chương trình thật. (forms: schedules) | mt_pin_tv_look | mt_read_tv, mt_contra_accident, mt_time_khang |
| `alibi` | alibi | /ˈæləbaɪ/ | chứng cứ ngoại phạm | Thu Ha has a good alibi. — Chị Thu Hà có chứng cứ ngoại phạm chắc chắn. (forms: alibis) | mt_pin_tv_look | mt_read_tv, mt_w_alibi |
| `ink` | ink | /ɪŋk/ | mực | All the words are in blue ink. — Mọi chữ đều viết bằng mực xanh. | mt_pin_cranes_look | mt_read_order |
| `paper` | paper | /ˈpeɪpə/ | giấy | How much paper is there? — Có bao nhiêu giấy? (a piece of paper = một tờ giấy) | mt_pin_cranes_look | mt_fill_paper, mt_q_seven |
| `handwriting` | handwriting | /ˈhændraɪtɪŋ/ | nét chữ, chữ viết tay | Every person has different handwriting. — Mỗi người có một nét chữ khác nhau. | mt_pin_cranes_look | mt_q_dot, mt_q_menu, mt_q_newline |
| `dot` | dot | /dɒt/ | dấu chấm | There is a small dot in the A. — Có một dấu chấm nhỏ trong chữ A. (forms: dots) | mt_pin_cranes_look | mt_q_dot, mt_q_newline |
| `proof` | proof | /pruːf/ | bằng chứng | We must have proof at the meeting. — Ở cuộc họp, mình phải có bằng chứng. | mt_phong_four | mt_w_must |
| `connect` | connect | /kəˈnekt/ | nối, liên kết | The red strings connect the photos on the board. — Những sợi chỉ đỏ nối các tấm ảnh trên bảng. (forms: connects) | cuối chương 1 | mt_q_two |
| `always` | always | /ˈɔːlweɪz/ | luôn luôn | Tuan always folds the cake boxes. — Anh Tuấn luôn là người gấp hộp bánh. | mt_tuan_talk | mt_fill_always, mt_q_thanh |
| `never` | never | /ˈnevə/ | không bao giờ | The quiet girl never says her name. — Cô bé ít nói không bao giờ nói tên mình. | mt_tuan_talk | mt_fill_always, mt_q_quach |
| `hospital` | hospital | /ˈhɒspɪtl/ | bệnh viện | Thu Ha is at the hospital all morning. — Chị Thu Hà ở bệnh viện cả buổi sáng. (forms: hospitals) | mt_thuha_talk | mt_q_pass, mt_ord_thuha |
| `visitor` | visitor | /ˈvɪzɪtə/ | khách (đến thăm) | Visitors must sign the visitor book. — Khách phải ký vào sổ khách. (forms: visitors) | mt_thuha_talk | mt_q_pass, mt_q_rules, mt_w_sign, mt_read_visitors |
| `robot` | robot | /ˈrəʊbɒt/ | rô-bốt | Nam’s robot can dance. — Rô-bốt của Nam biết nhảy. (forms: robots) | mt_nam_talk | mt_q_robot |
| `corner` | corner | /ˈkɔːnə/ | góc | A girl is sitting in the corner. — Một bạn gái đang ngồi ở góc phòng. (forms: corners) | mt_nam_talk | mt_q_photo |
| `long_hair` | long hair | /ˌlɒŋ ˈheə/ | tóc dài | The girl has long hair. — Bạn gái ấy có mái tóc dài. | mt_nam_talk | mt_q_photo, mt_w_photo |
| `review` | review | /rɪˈvjuː/ | lời nhận xét (của khách) | A good review makes the baker happy. — Một lời nhận xét tốt làm người làm bánh vui. (forms: reviews) | mt_sang_talk | mt_q_sang, mt_q_helmet, mt_contra_reviews |
| `helmet` | helmet | /ˈhelmɪt/ | mũ bảo hiểm | His helmet is big and black. — Mũ bảo hiểm của ông ta to và màu đen. (forms: helmets) | mt_sang_talk | mt_q_sang, mt_q_helmet, mt_contra_reviews |
| `sticker` | sticker | /ˈstɪkə/ | hình dán | There’s a red star sticker on the helmet. — Trên mũ có một hình dán ngôi sao đỏ. (forms: stickers) | mt_sang_talk | mt_q_sang, mt_q_helmet |
| `pack` | pack | /pæk/ | xấp, gói (a pack of = một xấp) | She buys one pack of paper. — Cô bé mua một xấp giấy. (forms: packs) | mt_thanh_talk | mt_q_thanh, mt_read_order |
| `mark` | mark | /mɑːk/ | dấu, vết | There’s a tiny crane mark in the corner. — Ở góc có một dấu hình con hạc nhỏ xíu. (forms: marks) | mt_shelf_look | mt_q_seven |
| `order` | order | /ˈɔːdə/ | đặt hàng; đơn đặt hàng | You can write an order in the book. — Bạn có thể viết đơn đặt hàng vào cuốn sổ. (forms: orders) | mt_orderbook_look | mt_read_order |
| `opposite` | opposite | /ˈɒpəzɪt/ | đối diện | The town hall is opposite the post office. — Uỷ ban ở đối diện bưu điện. | mt_lan_way | mt_ord_way |
| `between` | between | /bɪˈtwiːn/ | ở giữa (hai thứ) | The bookshop is between the bakery and the tea shop. — Hiệu sách ở giữa tiệm bánh và quán trà. | mt_lan_way | mt_q_between |
| `modern` | modern | /ˈmɒdn/ | hiện đại | The shopping centre is more modern than the old shops. — Trung tâm thương mại hiện đại hơn những cửa hàng cũ. | mt_lan_way | mt_fill_more |
| `sign` | sign | /saɪn/ | ký tên | Please sign your name here. — Vui lòng ký tên vào đây. (forms: signs) | mt_ngoc_talk | mt_q_rules, mt_w_sign |
| `plan` | plan | /plæn/ | kế hoạch | Quach Phat’s plan is in the records room. — Kế hoạch của Quách Phát ở phòng lưu trữ. (forms: plans) | mt_ngoc_talk | mt_read_plan, mt_ord_ask |
| `family_name` | family name | /ˈfæməli neɪm/ | họ | Vy’s family name is Quach. — Họ của Vy là Quách. (forms: family names) | mt_vbook_look | mt_read_visitors, mt_fill_daughter |
| `daughter` | daughter | /ˈdɔːtə/ | con gái | Vy is Mr. Quach’s daughter. — Vy là con gái ông Quách. (forms: daughters) | mt_vbook_look | mt_fill_daughter, mt_q_why |
| `shy` | shy | /ʃaɪ/ | nhút nhát | Vy is shy, but she notices everything. — Vy nhút nhát, nhưng để ý mọi thứ. | mt_vy_talk | mt_q_vy, mt_fill_but |
| `truth` | truth | /truːθ/ | sự thật | A good detective finds the truth. — Một thám tử giỏi tìm ra sự thật. | mt_truth | mt_q_why |
| `brave` | brave | /breɪv/ | dũng cảm | Vy is very brave. — Vy rất dũng cảm. (forms: braver) | mt_truth | mt_w_brave |
| `repair` | repair | /rɪˈpeə/ | sửa chữa | Quach Phat pays to repair the old shops. — Quách Phát trả tiền sửa những cửa hàng cũ. (forms: repairs) | cuối chương 4 | mt_q_end |

*(46 từ, trong khoảng 36–56. Từ nào cũng có bước `vocab` ở ít nhất một nơi. Ví dụ đều ở thì hiện tại.)*

---

## 11. Bài học (`C.lessons`) — 7 bài (ôn Unit 1–7)

### `mt_l_present` — Hiện tại đơn và trạng từ tần suất (Unit 1) (hiện ở `mt_tuan_talk`)
- Hiện tại đơn nói thói quen, việc lặp lại: I fold boxes. · He / She / Tuan fold**s** boxes. (thêm -s/-es khi chủ ngữ là he, she, it hoặc một người)
- Phủ định và câu hỏi: He **doesn’t** fold cranes. · **Does** Vy fold cranes? — Yes, she does.
- Trạng từ tần suất (từ nhiều tới ít): always (luôn luôn) · usually (thường xuyên) · often (hay) · sometimes (thỉnh thoảng) · never (không bao giờ).
- Vị trí: đứng **trước** động từ thường (Tuan **always** folds the boxes), đứng **sau** am / is / are (Vy **is always** quiet).
Ví dụ: Tuan always folds the cake boxes. — Anh Tuấn luôn là người gấp hộp bánh. · Tuan usually helps on Sundays. — Anh Tuấn thường phụ tiệm vào Chủ nhật. · The quiet girl never says her name. — Cô bé ít nói không bao giờ nói tên mình. · Vy is always quiet. — Vy lúc nào cũng ít nói.
**quick `mt_qq_present`** (words: always) — Chọn câu đúng: “Vy luôn luôn gấp giấy.”
- ✔ Vy always folds paper.
- ✘ Vy folds always paper. — *Trạng từ tần suất đứng trước động từ thường: Vy always folds paper.*
- ✘ Vy always fold paper. — *Chủ ngữ là Vy (một người), nên động từ thêm -s: folds.*

### `mt_l_there` — There is / there are, giới từ chỉ vị trí và ’s (Unit 2) (hiện ở `mt_pin_card_look`)
- There is + một thứ (số ít) / thứ không đếm được: There is a card on the board. There is some ink on my hand.
- There are + nhiều thứ (số nhiều): There are many photos on the board.
- Phủ định: There isn’t a… / There aren’t any… · Câu hỏi: Is there…? / Are there…?
- Giới từ: in (trong) · on (trên) · under (dưới) · next to (bên cạnh) · between (ở giữa) · behind (phía sau) · in front of (phía trước) · above (phía trên).
- ’s chỉ sở hữu: Khang’s card (tấm thiếp của Khang) · Grandma Hanh’s bakery (tiệm bánh của bà Hạnh).
Ví dụ: There is a photo of the restaurant on the board. — Trên bảng có một tấm ảnh nhà hàng. · There are three red strings on the board. — Có ba sợi chỉ đỏ trên tấm bảng. · Khang’s card is next to Luc’s words. — Tấm thiếp của Khang ở cạnh lời khai của Lực.
**quick `mt_qq_there`** (words: board) — Chọn câu đúng: “Có bốn tấm ảnh ở trên tấm bảng.”
- ✔ There are four photos on the board.
- ✘ There is four photos on the board. — *“four photos” là số nhiều, nên dùng “There are”.*
- ✘ There are four photos under the board. — *“under” là ở dưới. “Ở trên tấm bảng” (gắn trên mặt bảng) là “on the board”.*

### `mt_l_describe` — Tả người: hiện tại tiếp diễn, be và have (Unit 3) (hiện ở `mt_nam_talk`)
- Hiện tại tiếp diễn = việc đang xảy ra lúc này: am / is / are + động từ-ing. She **is folding** a crane. They **are sitting** in the corner.
- Tả ngoại hình bằng **have / has**: She **has** long hair. He **has** glasses. (Không nói “She is long hair”.)
- Tả bằng **be** + tính từ: He **is** tall. She **is** quiet / shy / kind / clever.
- Tả quần áo bằng hiện tại tiếp diễn: She **is wearing** a teal shirt.
Ví dụ: The girl has long hair. — Bạn gái ấy có mái tóc dài. · She is folding a white paper crane. — Bạn ấy đang gấp một con hạc giấy trắng. · Tuan is very tall. — Anh Tuấn rất cao. · Vy is quiet, but she is very clever. — Vy ít nói, nhưng rất thông minh.
**quick `mt_qq_describe`** (words: long_hair) — Chọn câu đúng để tả bạn gái trong ảnh.
- ✔ She has long hair, and she’s wearing a teal shirt.
- ✘ She is long hair, and she’s wearing a teal shirt. — *Tả tóc dùng “have / has”: She has long hair.*
- ✘ She has long hair, and she wearing a teal shirt. — *Hiện tại tiếp diễn cần “is”: she’s (she is) wearing.*

### `mt_l_compare` — So sánh hơn và chỉ đường (Unit 4) (hiện ở `mt_lan_way`)
- Tính từ ngắn: thêm -er + than: old → old**er** than, big → bi**gg**er than, nice → nicer than, friendly → friendl**ier** than.
- Tính từ dài: more + tính từ + than: **more modern** than, **more beautiful** than.
- Đặc biệt: good → **better**, bad → **worse**.
- Chỉ đường: Go along… (đi dọc) · Turn left / right (rẽ trái / phải) · It’s on your left / right (ở bên tay trái / phải) · opposite (đối diện) · next to (bên cạnh) · between… and… (ở giữa… và…).
Ví dụ: The bookshop is older than the bakery. — Hiệu sách lâu đời hơn tiệm bánh. · A shopping centre is more modern than the old shops. — Trung tâm thương mại hiện đại hơn những cửa hàng cũ. · Go along Bach Dang Street. The town hall is on your right. — Đi dọc phố Bạch Đằng. Uỷ ban ở bên tay phải.
**quick `mt_qq_compare`** (words: shopping_centre, modern) — Chọn câu đúng: “Trung tâm thương mại to hơn tiệm bánh.”
- ✔ The shopping centre is bigger than the bakery.
- ✘ The shopping centre is more big than the bakery. — *“big” là tính từ ngắn: bigger (gấp đôi chữ g rồi thêm -er), không dùng “more big”.*
- ✘ The shopping centre is bigger as the bakery. — *So sánh hơn dùng “than”: bigger than.*

### `mt_l_count` — Danh từ đếm được / không đếm được, must / mustn’t (Unit 5) (hiện ở `mt_shelf_look`)
- Đếm được: a crane, two cranes, a pack, three packs. Hỏi số lượng: **How many** packs?
- Không đếm được: paper, ink, bread, money, water (không thêm -s, không dùng a). Hỏi: **How much** paper? · Đếm bằng đơn vị: **a piece of** paper, **a pack of** paper, **a bottle of** ink.
- some / much / many: There is some paper. There isn’t much ink. There are many customers.
- must = phải (quy định, việc cần làm) · mustn’t = không được. Visitors **must** sign the book. You **mustn’t** run in the meeting room.
Ví dụ: How much paper is there? — There isn’t any. — Có bao nhiêu giấy? — Không còn chút nào. · She buys a pack of paper every Sunday. — Chủ nhật nào cô bé cũng mua một xấp giấy. · How many cranes are there? — There are seven. — Có bao nhiêu con hạc? — Có bảy con. · You mustn’t shout in the meeting room. — Không được la hét trong phòng họp.
**quick `mt_qq_count`** (words: paper, pack) — Chọn câu hỏi đúng.
- ✔ How much paper do we need?
- ✘ How many paper do we need? — *“paper” không đếm được, nên dùng “How much”. (Nếu đếm xấp giấy thì: How many packs?)*
- ✘ How much papers do we need? — *Danh từ không đếm được không thêm -s: paper.*

### `mt_l_should` — should / shouldn’t, some / any (Unit 6) (hiện ở `mt_hanh_talk`)
- should = nên, shouldn’t = không nên, + động từ nguyên mẫu (không “to”, không -s): You **should** keep the bakery. You **shouldn’t be** sad.
- Câu hỏi: **Should** we tell Grandma? — Yes, we should.
- some: dùng trong câu khẳng định (và lời mời, lời nhờ): We have some proof. Would you like some cake?
- any: dùng trong câu phủ định và câu hỏi: There aren’t any customers. Is there any paper?
Ví dụ: We should keep the old shops. — Chúng ta nên giữ những cửa hàng cũ. · You shouldn’t be sad, Grandma. — Bà đừng buồn ạ. · We have some proof. — Chúng ta có một vài bằng chứng. · Is there any White Crane paper? — Còn giấy White Crane không?
**quick `mt_qq_should`** — Chọn câu đúng: “Bà không nên buồn.”
- ✔ You shouldn’t be sad.
- ✘ You don’t should be sad. — *Phủ định của “should” là “shouldn’t”, không dùng “don’t”.*
- ✘ You shouldn’t to be sad. — *Sau “should / shouldn’t” là động từ nguyên mẫu, không có “to”.*

### `mt_l_wh` — Câu hỏi Wh- và and / but / so / because (Unit 7) (hiện ở `mt_ngoc_talk`)
- What (cái gì) · What time (mấy giờ) · When (khi nào) · Where (ở đâu) · Who (ai) · Why (tại sao) · How (thế nào) · How many / How much (bao nhiêu) · How often (bao lâu một lần).
- Với động từ thường: Từ để hỏi + do / does + chủ ngữ + động từ: Where **does** Vy buy her paper? Why **do** you fold cranes?
- Với be: Từ để hỏi + am / is / are + chủ ngữ: Where **is** Quach Phat’s plan?
- and (và) · but (nhưng, hai ý trái ngược) · so (nên, đứng trước kết quả) · because (bởi vì, đứng trước lý do).
Ví dụ: Where is Quach Phat’s plan? — Kế hoạch của Quách Phát ở đâu? · What time does the meeting start? — Cuộc họp bắt đầu lúc mấy giờ? · Vy is quiet, but she notices everything. — Vy ít nói, nhưng để ý mọi thứ. · The shop is closed, so she writes in the order book. — Hiệu sách đóng cửa, nên cô bé viết vào sổ đặt hàng.
**quick `mt_qq_wh`** (words: truth) — Chọn câu hỏi và câu trả lời đúng.
- ✔ Why does Vy fold the cranes? — Because she loves the old shops.
- ✘ Why Vy folds the cranes? — Because she loves the old shops. — *Câu hỏi với động từ thường cần “does”: Why does Vy fold…?*
- ✘ What does Vy fold the cranes? — Because she loves the old shops. — *Trả lời bằng “Because” thì câu hỏi phải là “Why” (tại sao), không phải “What”.*

---
## 12. Bốn chương

### Chương 1 — The Seventh Crane / Con hạc thứ bảy
**recap:** Sáng thứ Bảy, 8 giờ 10. Chiều nay lúc 4 giờ, Uỷ ban phường họp để quyết định có cho Công ty Quách Phát xây trung tâm thương mại trên phố Bạch Đằng hay không. Tiệm bánh nhà Lan đã treo biển bán. Trên bậc cửa nhà bạn có một con hạc giấy thứ bảy. Việc đầu tiên: xem con hạc, rồi xem lại Bảng điều tra trong phòng bạn.

**Mục tiêu (mỗi mục 2 gợi ý, gợi ý 2 chỉ chỗ bấm):**
1. Xem con hạc trên bậc cửa — done `clue:mt_crane7`
   - Con hạc giấy nằm trên bậc cửa nhà bạn, ngoài phố Bạch Đằng.
   - Đi qua cửa ở tường dưới phòng bạn ra phố Bạch Đằng, rồi bấm vào bậc cửa nhà bạn ở góc trên bên trái của phố, ngay dưới cửa nhà.
2. Nói chuyện với Lan — done `beat:mt_lan1_talk`
   - Lan đang ở trong phòng bạn, tay cầm tờ báo.
   - Ở phòng của bạn, bấm vào Lan đứng giữa phòng, lệch về bên trái.
3. Xem ba manh mối của ba vụ trên Bảng điều tra — done `clue:mt_card`, `clue:mt_luc`, `clue:mt_schedule`
   - Bảng điều tra treo trên tường phòng bạn. Xem lần lượt từ trái sang phải: danh thiếp, lời khai của Lực, lịch phát sóng.
   - Ở phòng của bạn, bấm vào tấm danh thiếp nhỏ ở bên trái Bảng điều tra (tường phía trên), rồi tờ giấy kẻ dòng ngay bên phải nó, rồi tờ lịch phát sóng ở giữa bảng.
4. So bảy con hạc và đọc danh sách của Phong — done `clue:mt_cranes`, `beat:mt_phong_four`
   - Hộp hạc giấy ở góc phải Bảng điều tra. Hãy xem con hạc trên bậc cửa trước. Xem hộp hạc xong thì Phong sẽ tới.
   - Ở phòng của bạn, bấm vào hộp hạc giấy ở bên phải Bảng điều tra (tường phía trên), rồi bấm vào Phong đứng bên phải phòng.

**Cảnh cuối chương 1 (`end`):**
1. nar: 10 giờ sáng. Bác Long gõ cửa, chiếc mũ cũ trên tay. Bác đứng rất lâu trước Bảng điều tra, nhìn từng sợi chỉ đỏ.
2. say long: **Good morning, detectives. The restaurant, the Tet market, the cinema… Three cases. Today we must connect them.** / Chào các thám tử. Nhà hàng, chợ Tết, rạp chiếu phim… Ba vụ án. Hôm nay chúng ta phải nối chúng lại với nhau.
3. vocab `connect`
4. **mcq `mt_q_two`** (words: connect, trouble)
   Q: What do the three clues on the board connect?
   - ✔ Khang and all the trouble: the restaurant, the market and the cinema.
   - ✘ Mr. Kien and the cinema. — *Ông Kiên đã được loại ở vụ rạp Sao Mai: lúc ấy ông đang lên TV trực tiếp. Ba manh mối (danh thiếp, lời khai của Lực, lịch phát sóng) đều chỉ tới Khang.*
   - ✘ Luc and the bakery. — *Lực có đi nói bánh nhà Lan bị hỏng, nhưng cũng là vì Khang trả tiền. Ba manh mối trên bảng (danh thiếp, lời khai của Lực, lịch phát sóng) đều chỉ tới Khang, ở cả nhà hàng, chợ Tết và rạp chiếu phim.*
5. say long: **But at the meeting, ideas aren’t enough. We must have proof, on paper.** / Nhưng ở cuộc họp, ý nghĩ thôi thì chưa đủ. Chúng ta phải có bằng chứng, trên giấy trắng mực đen.
6. **write `mt_w_must`** — Ghi vào sổ tay. Viết câu: “Ở cuộc họp, chúng ta phải có bằng chứng.” (words: proof)
   model: **At the meeting, we must have proof.**
   accepted:
   - `{At the meeting, |At the meeting |}we must have proof{| at the meeting}.`
   - `We must have {some |}proof {at|for} the meeting{| , Mr. Long}.`
7. say long: **I can ask an old friend at the police station about Khang. You and Phong: ask about the cranes on Bach Dang Street. See you this afternoon.** / Bác sẽ hỏi một người bạn cũ ở đồn công an về Khang. Cháu với Phong: đi hỏi chuyện những con hạc trên phố Bạch Đằng. Chiều nay gặp lại.
8. say phong: **Proof first! Let’s go, detective!** / Bằng chứng trước đã! Đi thôi, thám tử!

### Chương 2 — Paper and Ink / Giấy và mực
**recap:** Bảy con hạc đều viết chữ in hoa mực xanh, và chữ A nào cũng có một dấu chấm nhỏ thay cho gạch ngang. Phong nghi bốn người: anh Tuấn, chị Thu Hà, Nam và Vy. Bác Long đi hỏi công an về Khang. Còn bạn ra phố Bạch Đằng: mỗi người ở đâu khi những con hạc xuất hiện? Ai viết chữ A có chấm? Và giấy gấp hạc mua ở đâu?

**Mục tiêu:**
1. Hỏi anh Tuấn và xem bảng giá — done `stmt:tuan_bakery`, `beat:mt_menu_look`
   - Anh Tuấn đang gấp hộp bánh trước tiệm bánh nhà Lan, ngoài phố.
   - Ở phố Bạch Đằng, bấm vào anh Tuấn đứng bên trái chồng hộp bánh trắng (phía trên); rồi bấm vào tấm bảng giá chữ A cạnh cửa tiệm bánh, bên trái anh Tuấn.
2. Hỏi bà Hạnh — done `clue:mt_worklist`
   - Bà Hạnh ngồi trước cửa tiệm bánh. Hỏi anh Tuấn trước đã.
   - Ở phố Bạch Đằng, bấm vào bà Hạnh ngồi bên trái tấm bảng giá (phía trên), gần cửa nhà bạn.
3. Hỏi chị Thu Hà — done `clue:mt_pass`
   - Chị Thu Hà đang chụp ảnh dãy cửa hàng cũ, trước hiệu sách.
   - Ở phố Bạch Đằng, bấm vào chị Thu Hà đứng phía dưới cửa hiệu sách, giữa phố.
4. Hỏi Nam — done `clue:mt_robot`, `clue:mt_photo447`
   - Nam đang ngồi chụp ảnh ở giữa phố, máy ảnh của lớp đeo trước ngực.
   - Ở phố Bạch Đằng, bấm vào Nam ở giữa phố, phía dưới chồng hộp bánh.
5. Hỏi cô Kim và anh Sang — done `stmt:kim_step`, `stmt:sang_helmet`
   - Cô Kim ở quán trà bên phải phố; anh Sang ngồi vẽ ở ghế dài phía dưới.
   - Ở phố Bạch Đằng, bấm vào cô Kim đứng bên phải bàn trà (bên phải, phía trên), rồi bấm vào anh Sang đứng bên trái ghế dài (phía dưới).
6. Vào hiệu sách: hỏi ông Thanh, xem giá giấy và sổ đặt hàng — done `stmt:thanh_girl`, `clue:mt_paper`, `flag:mt_morning`
   - Hiệu sách là cửa có chữ BOOKS ở giữa tường trên của phố. Hỏi cô Kim trước khi xem sổ đặt hàng.
   - Ở hiệu sách, bấm vào ông Thanh đứng sau quầy bên phải; rồi bấm vào giá giấy màu ở góc trên bên trái, và cuốn sổ đặt hàng trên giá gỗ nhỏ ở phía dưới, bên trái cửa ra.

**Cảnh cuối chương 2 (`end`):**
1. nar: 1 giờ 15 chiều. Cả đội ngồi trên ghế dài trước quán trà cô Kim, xem lại sổ tay. Phong cầm con hạc thứ bảy lên, soi trước nắng.
2. say phong: **This paper isn’t White Crane paper. It’s thick, and it’s cream. Can we open the crane?** / Giấy này không phải giấy White Crane. Nó dày, lại màu kem. Mình mở con hạc ra được không?
3. say me: **OK. Very slowly, Phong.** / Được. Thật chậm thôi, Phong.
4. nar: Bạn khẽ mở từng nếp gấp. Tờ giấy đã cũ, mép hơi ngả màu. Mặt trong có in tên một công ty ở đầu trang, và mấy dòng viết tay: một lời dặn cũ, viết từ trước khi Khang bị bắt…
5. doc `mt_insidedoc`
6. clue `mt_inside`
7. say lan: **Quach Phat Company paper! It’s an old note from Mr. Quach to Khang!** / Giấy của Công ty Quách Phát! Đây là một lời dặn cũ của ông Quách gửi Khang!
8. **mcq `mt_q_inside`** (words: paper)
   Q: The seventh crane is on Quach Phat Company paper. What does it tell us?
   - ✔ The crane person can get paper from Quach Phat Company.
   - ✘ The crane person works at the bookshop. — *Hiệu sách bán giấy White Crane, nhưng con hạc thứ bảy gấp bằng giấy viết thư của Công ty Quách Phát: người gấp hạc lấy được giấy của công ty ấy.*
   - ✘ Khang folds the cranes. — *Khang đang bị công an giữ từ vụ rạp Sao Mai, còn lời dặn cũ này là gửi CHO Khang. Điều nó cho biết: người gấp hạc lấy được giấy của Công ty Quách Phát.*
9. say phong: **“Be polite! Don’t make any trouble”? So why does Khang make trouble?** / “Lịch sự! Đừng gây chuyện”? Vậy sao Khang lại gây chuyện?
10. nar: Điện thoại của bạn rung lên: tin nhắn của bác Long. Bác đang ở Uỷ ban, có tin mới về Khang, hẹn cả đội ở phòng lưu trữ.
11. say lan: **Grandma and Tuan are taking the cakes to the town hall. Let’s go too!** / Bà với anh Tuấn đang mang bánh tới Uỷ ban. Mình cũng đi thôi!

### Chương 3 — At the Town Hall / Ở Uỷ ban
**recap:** Bên trong con hạc thứ bảy là giấy viết thư của Công ty Quách Phát: lời dặn ông Quách gửi Khang, “Lịch sự! Đừng gây chuyện.” Người gấp hạc lấy được giấy của Quách Phát. Ba nghi phạm đã có chứng cứ ngoại phạm: anh Tuấn (sổ phụ việc), chị Thu Hà (thẻ khách bệnh viện), Nam (ảnh đội rô-bốt). Còn ảnh 4:47 và dòng đặt giấy chữ A có chấm thì chưa biết của ai. Bác Long đang đợi ở phòng lưu trữ của Uỷ ban.

**Mục tiêu:**
1. Hỏi Lan đường tới Uỷ ban — done `beat:mt_lan_way`
   - Lan đang đợi bạn ở cuối phố Bạch Đằng, cạnh biển chỉ đường.
   - Ở phố Bạch Đằng, bấm vào Lan đứng phía dưới cột biển chỉ đường, bên phải phố.
2. Vào sảnh Uỷ ban, hỏi cô Ngọc — done `beat:mt_ngoc_talk`
   - Uỷ ban ở bên phải phố: đi qua cửa “Town Hall” ở tường phải.
   - Ở sảnh Uỷ ban, bấm vào cô Ngọc đứng sau bàn tiếp đón, bên trái, phía trên.
3. Ký sổ khách — done `clue:mt_visitors`
   - Cuốn sổ khách nằm trên giá nhỏ ngay cạnh bàn tiếp đón. Hỏi cô Ngọc trước.
   - Ở sảnh Uỷ ban, bấm vào cuốn sổ khách trên giá nhỏ, ngay bên phải bàn tiếp đón.
4. Nói chuyện với ông Quách và Vy — done `stmt:quach_khang`, `beat:mt_vy_talk`
   - Ông Quách đứng dưới chiếc đồng hồ lớn; Vy ngồi một mình ở góc sảnh. Ký sổ khách trước đã.
   - Ở sảnh Uỷ ban, bấm vào ông Quách đứng dưới đồng hồ tròn (giữa, phía trên), rồi bấm vào Vy ở góc dưới bên phải, cạnh ghế dài.
5. Nghe Phong — done `beat:mt_phong_vy`
   - Phong có điều muốn nói về Vy. Nói chuyện với Vy trước.
   - Ở sảnh Uỷ ban, bấm vào Phong đứng bên trái, ngay dưới dải thảm đỏ.
6. Vào phòng lưu trữ: đọc kế hoạch, rồi nghe bác Long — done `clue:mt_plan`, `clue:mt_helmet`
   - Phòng lưu trữ là cửa “Records Room” ở tường trên của sảnh. Hỏi cô Ngọc trước khi đọc hồ sơ.
   - Ở phòng lưu trữ, bấm vào tập hồ sơ bìa xanh trên bàn dài giữa phòng, rồi bấm vào bác Long đứng bên phải bàn.

**Cảnh cuối chương 3 (`end`):**
1. nar: 3 giờ 30. Sảnh Uỷ ban đông dần. Bác Tư chống gậy đi vào, bà Năm đi cạnh. Ông Kiên và anh Quân của rạp Sao Mai, cô Kim, anh Sang, ông Thanh… Bà Hạnh và anh Tuấn bày bốn mươi hộp bánh lên bàn.
2. say long: **Good work, detective. Now we can show the truth about Khang at the meeting.** / Giỏi lắm, thám tử. Giờ chúng ta có thể nói sự thật về Khang ở cuộc họp.
3. say long: **But one question is still open: who folds the cranes, and why? That person wants us here today.** / Nhưng còn một câu hỏi chưa có lời đáp: ai gấp những con hạc, và vì sao? Người đó muốn chúng ta có mặt ở đây hôm nay.
4. say phong: **The meeting starts at four. Hmm… how many minutes do we have?** / Bốn giờ là họp. Hừm… mình còn bao nhiêu phút nhỉ?
5. **order `mt_ord_minutes`** — Xếp lại câu hỏi của Phong: “Mình còn bao nhiêu phút?” → **How many minutes do we have?** (extra: `much`)
6. say lan: **Thirty minutes!** / Ba mươi phút!
7. nar: Ở góc sảnh, Vy vẫn ngồi một mình. Bạn ấy cúi đầu, lặng lẽ lau nước mắt, hai tay ôm chặt chiếc cặp hồng.

### Chương 4 — Save the Old Shops / Hãy cứu những cửa hàng cũ
**recap:** Bản kế hoạch của Quách Phát ghi rõ: những cửa hàng nói “không” đều do “Khang, trợ lý của chúng tôi” tới gặp. Ảnh công an chụp chiếc mũ bảo hiểm đen dán ngôi sao đỏ của Khang: chính hắn trả tiền cho những lời chê. Còn ba mươi phút nữa là họp. Câu hỏi cuối cùng: ai gấp những con hạc, và vì sao?

**Mục tiêu:**
1. Lập bảng hạc giấy với Phong — done `beat:mt_phong_table`
   - Phong đang đợi bạn ở sảnh Uỷ ban với cuốn sổ tay.
   - Ở sảnh Uỷ ban, bấm vào Phong đứng bên trái, ngay dưới dải thảm đỏ.
2. Xếp lại câu chuyện về Khang với bác Long — done `beat:mt_long_line`
   - Bác Long đang đợi bạn trong sảnh, muốn cùng bạn chuẩn bị cho cuộc họp.
   - Ở sảnh Uỷ ban, bấm vào bác Long đứng bên phải, ngay dưới dải thảm đỏ (phía dưới đồng hồ).
3. Trả lời câu hỏi: ai gấp những con hạc? — done `flag:mt_vy_truth`
   - Làm xong bảng với Phong và câu chuyện với bác Long, rồi tới chỗ Lan. Mở sổ tay xem lại nét chữ, ảnh và sổ khách trước khi chọn.
   - Ở sảnh Uỷ ban, bấm vào Lan đứng bên trái sảnh, phía dưới bàn tiếp đón.
4. Vào phòng họp — done `flag:mt_meeting`
   - Phòng họp là cửa “Meeting Room” ở tường phải của sảnh. Bà Diệp chủ trì cuộc họp.
   - Ở phòng họp, bấm vào bà Diệp ở đầu bàn họp, phía trên, chính giữa.

**Cảnh cuối chương 4 (`end`, kết thúc vụ và Mùa 1):**
1. nar: Ông Quách cầm con hạc giấy của Vy lên. Tay ông run run. Rất lâu, ông không nói gì.
2. say quach: **Vy… my quiet little girl. You’re braver than your dad.** / Vy… con gái bé nhỏ ít nói của bố. Con còn dũng cảm hơn bố.
3. say quach: **I’m sorry, everybody. I never want to hurt anybody. Khang goes too far, and I don’t stop him. That’s my mistake.** / Tôi xin lỗi mọi người. Tôi chưa bao giờ muốn làm ai bị thương. Khang làm quá tay, mà tôi không ngăn cậu ta. Đó là lỗi của tôi.
4. say quach: **Quach Phat stops the shopping centre plan. And my company can pay to repair the old shops: Mr. Tu’s stairs, the market, the cinema.** / Quách Phát dừng kế hoạch trung tâm thương mại. Và công ty tôi sẽ trả tiền sửa những cửa hàng cũ: cầu thang nhà bác Tư, khu chợ, rạp chiếu phim.
5. vocab `repair`
6. say diep: **Thank you, Mr. Quach. Then the answer is NO to the shopping centre. The old shops stay on Bach Dang Street!** / Cảm ơn ông Quách. Vậy câu trả lời là KHÔNG với trung tâm thương mại. Những cửa hàng cũ được ở lại trên phố Bạch Đằng!
7. nar: Cả phòng họp vỗ tay rào rào. Bà Hạnh ôm chầm lấy Lan. Bác Tư giơ cao cây gậy.
8. say phong: **YES! We win! The Xu Dong Detective Team wins!** / Hoan hô! Thắng rồi! Đội thám tử Xứ Đông thắng rồi!
9. say ngoc: **Phong! You mustn’t shout in the meeting room!** / Phong! Không được la hét trong phòng họp!
10. say phong: **Sorry, Ms. Ngoc… (very quietly) yes!** / Cháu xin lỗi cô Ngọc… (thật khẽ) hoan hô!
11. **mcq `mt_q_end`** (words: repair, shopping_centre)
    Q: What does Mr. Quach do now?
    - ✔ He stops the plan, and he pays to repair the old shops.
    - ✘ He builds the shopping centre next year. — *Ông Quách nói “Quach Phat stops the shopping centre plan”: ông dừng hẳn kế hoạch, và trả tiền sửa những cửa hàng cũ.*
    - ✘ He buys Grandma Hanh’s bakery. — *Không ai bán tiệm bánh nữa! Ông Quách dừng kế hoạch và trả tiền sửa (repair) những cửa hàng cũ.*
12. say thuha: **This is the best story of my life. And every word of it is true!** / Đây là bài báo hay nhất đời chị. Mà từng chữ trong đó đều là sự thật!
13. nar: Một tuần sau, sáng Chủ nhật. Tấm biển FOR SALE đã được gỡ xuống. Cánh cửa gỗ cũ của tiệm bánh mở toang, mùi bánh mì nóng bay khắp phố Bạch Đằng. Bà Hạnh mời cả phố ăn bánh miễn phí: bác Tư, bà Năm, ông Kiên, anh Quân, cô Kim, ông Thanh… Anh Sang mua hai ổ bánh mì và viết một lời nhận xét thật lòng: năm ngôi sao.
14. say hanh: **Fifty years, and fifty more! Cakes for everybody, free today!** / Năm mươi năm, và thêm năm mươi năm nữa! Hôm nay bánh mời mọi người, không lấy tiền!
15. nar: Ông Quách đứng ngập ngừng ở cửa. Bà Hạnh cười, đưa cho ông một chiếc bánh còn nóng. Bên cạnh ông, Vy đang gấp những con hạc mới bằng giấy White Crane. Lần này, Vy viết lên cánh hạc thật to: THANK YOU.
16. say vy: **No more secrets. These cranes say: THANK YOU.** / Không còn bí mật nữa. Những con hạc này nói: CẢM ƠN.
17. **write `mt_w_save`** — Viết dòng cuối vào sổ tay vụ án. Viết câu: “Những cửa hàng cũ được ở lại trên phố Bạch Đằng.”
    model: **The old shops stay on Bach Dang Street.**
    accepted:
    - `The old shops stay on Bach Dang Street{| !| , Lan}.`
    - `{All the|All of the|Our} old shops stay on Bach Dang Street.`
18. say lan: **Thank you, detective. Thank you, everybody. Our street is still our street.** / Cảm ơn cậu, thám tử. Cảm ơn mọi người. Phố của chúng mình vẫn là phố của chúng mình.
19. nar: Nam chạy tới, thở hổn hển, tay vẫy một phong bì dán tem lạ.
20. say nam: **Detective! Phong! A letter for the Xu Dong Detective Team, from Tokyo!** / Thám tử! Phong! Có thư gửi Đội thám tử Xứ Đông, từ Tokyo!
21. doc `mt_letter`
22. say nam: **A robot contest in Tokyo! And strange things are happening to the robots at night!** / Một cuộc thi rô-bốt ở Tokyo! Mà ban đêm lại có chuyện lạ xảy ra với những con rô-bốt!
23. say phong: **A new case! In Japan! Proof first, Nam!** / Một vụ án mới! Ở Nhật Bản! Bằng chứng trước đã nhé, Nam!
24. say long: **Pack your bags, detectives. A new case is waiting.** / Chuẩn bị hành lý đi, các thám tử. Một vụ án mới đang chờ.
25. nar: Mùa 1 khép lại trên phố Bạch Đằng, trong mùi bánh mì nóng và những con hạc giấy trắng. Mùa 2: Tokyo, những con rô-bốt biết đi trong đêm… và Nam là nhân vật chính.

---

## 13. Đếm thử thách: 68 (trong khoảng 55–80)

intro 1 (`mt_q_notice`)
**Chương 1 — 14:** mt_step_look 2 (`mt_q_crane7`, `mt_w_fold`) · mt_lan1_talk 1 (`mt_q_lan`) · mt_pin_card_look 2 (`mt_q_card`, `mt_fill_there`) · mt_pin_luc_look 2 (`mt_q_luc`, `mt_ord_luc`) · mt_pin_tv_look 2 (`mt_read_tv`, `mt_w_alibi`) · mt_pin_cranes_look 1 (`mt_q_dot`) · mt_phong_four 2 (`mt_read_list`, `mt_ord_where`) · cuối chương 1: 2 (`mt_q_two`, `mt_w_must`).
**Chương 2 — 20:** mt_tuan_talk 2 (`mt_q_tuan`, `mt_fill_always`) · mt_menu_look 1 (`mt_q_menu`) · mt_hanh_talk 2 (`mt_read_work`, `mt_fill_any`) · mt_thuha_talk 2 (`mt_q_pass`, `mt_ord_thuha`) · mt_nam_talk 3 (`mt_q_robot`, `mt_q_photo`, `mt_w_photo`) · mt_kim_talk 1 (`mt_q_kim`) · mt_sang_talk 1 (`mt_q_sang`) · mt_thanh_talk 2 (`mt_q_thanh`, `mt_q_sunday`) · mt_shelf_look 1 (`mt_fill_paper`) · mt_orderbook_look 4 (`mt_read_order`, `mt_q_newline`, `mt_q_seven`, `mt_time_morning`) · cuối chương 2: 1 (`mt_q_inside`).
**Chương 3 — 16:** mt_lan_way 3 (`mt_fill_more`, `mt_ord_way`, `mt_q_between`) · mt_ngoc_talk 2 (`mt_q_rules`, `mt_ord_ask`) · mt_vbook_look 3 (`mt_w_sign`, `mt_read_visitors`, `mt_fill_daughter`) · mt_quach_talk 1 (`mt_q_quach`) · mt_vy_talk 1 (`mt_q_vy`) · mt_phong_vy 1 (`mt_fill_but`) · mt_file_look 2 (`mt_read_plan`, `mt_contra_khang`) · mt_long_photo 2 (`mt_q_helmet`, `mt_w_one`) · cuối chương 3: 1 (`mt_ord_minutes`).
**Chương 4 — 10:** mt_phong_table 1 (`mt_read_table`) · mt_long_line 1 (`mt_time_khang`) · mt_truth 2 (`mt_who`, `mt_w_brave`) · mt_meeting_open 4 (`mt_contra_accident`, `mt_contra_reviews`, `mt_ord_present`, `mt_q_why`) · cuối chương 4: 2 (`mt_q_end`, `mt_w_save`).
**Câu hỏi nhanh của 7 bài học — 7:** `mt_qq_present`, `mt_qq_there`, `mt_qq_describe`, `mt_qq_compare`, `mt_qq_count`, `mt_qq_should`, `mt_qq_wh`.

Các loại: **mcq 33** (26 câu thường — trong đó nghe 6: `mt_q_lan`, `mt_q_tuan`, `mt_q_kim`, `mt_q_sang`, `mt_q_thanh`, `mt_q_quach`; nhìn ảnh 8: `mt_q_card`, `mt_q_dot`, `mt_q_menu`, `mt_q_pass`, `mt_q_robot`, `mt_q_photo`, `mt_q_newline`, `mt_q_helmet` — và 7 câu hỏi nhanh) · **order 7** · **fill 7** · **read 7** (mỗi bài 2–3 câu hỏi, đều là mcq) · **write 8** · **contra 3** · **timeline 2** · **accuse 1**. Tổng 33 + 7 + 7 + 7 + 8 + 3 + 2 + 1 = 68.
Không có mcq nào hỏi “Ai đã / Ai đang …” (câu hỏi người gấp hạc là bước `accuse` `mt_who`). Mỗi phương án sai của mọi mcq (kể cả câu trong `read` và câu hỏi nhanh) đều có lời giải thích tiếng Việt.
*(Nếu cần bớt cho vừa 60 phút: bỏ `mt_q_sunday` và `mt_ord_minutes` → 66.)*

Ôn ngữ pháp Unit 1–7 phân bố đều: U1 hiện tại đơn, trạng từ tần suất (`mt_fill_always`, `mt_ord_luc`, `mt_q_thanh`, `mt_qq_present`) · U2 there is/are, giới từ, ’s (`mt_fill_there`, `mt_q_between`, `mt_qq_there`) · U3 tả người, hiện tại tiếp diễn (`mt_q_photo`, `mt_w_photo`, `mt_qq_describe`, `mt_w_brave`) · U4 so sánh hơn, chỉ đường (`mt_fill_more`, `mt_ord_way`, `mt_qq_compare`) · U5 đếm được/không đếm được, must/mustn’t (`mt_fill_paper`, `mt_q_rules`, `mt_w_must`, `mt_qq_count`) · U6 should/shouldn’t, some/any (`mt_fill_any`, `mt_qq_should`) · U7 TV, câu hỏi Wh-, liên từ (`mt_read_tv`, `mt_ord_where`, `mt_ord_ask`, `mt_ord_minutes`, `mt_fill_but`, `mt_ord_present`, `mt_qq_wh`).

---
## 14. Phần của vụ trong câu chuyện lớn (`cases/mua-1.js`) — khép lại mọi tuyến của Mùa 1

**Con hạc:** không khai `C.crane` (mùa có 6 con, `TT.season.cranes: 6`, câu đã đủ). Con hạc thứ bảy chỉ là manh mối `mt_crane7`.

**Ghi chú trên Bảng điều tra (`C.notes`)** — mỗi tuyến ít nhất một ghi chú khép lại câu chuyện:
- `mt_folder` · `cranes` · Người gấp hạc là Vy (Quách Tường Vy, lớp 6B), con gái ông Quách. Trong sổ khách của Uỷ ban, Vy tự viết tên mình: chữ A có chấm, giống hệt chữ A trên bảy con hạc và trên dòng đặt giấy White Crane. Ảnh 4:47 có chiếc cặp hồng treo ngôi sao giấy của Vy. Vy nghe bố nói chuyện điện thoại với Khang, thương bố mà cũng thương phố cũ, quá nhút nhát để nói ra, nên để lại hạc giấy cho thám tử. SAVE THE OLD SHOPS ON BACH DANG STREET — Bí ẩn của mùa đã có lời giải.
- `mt_four` · `cranes` · Ba người kia không gấp hạc: anh Tuấn phụ tiệm bánh cả ngày hôm khu vui chơi (sổ phụ việc của bà Hạnh); chị Thu Hà ở bệnh viện tới 12:40 khi con hạc SHOPS được tìm thấy (thẻ khách bệnh viện); Nam ở câu lạc bộ rô-bốt sáng Tết (ảnh 9:50). Chữ A của cả ba đều có gạch ngang.
- `mt_khang` · `quach` · Khang là trợ lý của Công ty Quách Phát: chính bản kế hoạch nộp Uỷ ban ghi “Khang, our assistant”. Hắn đứng sau mọi chuyện: bẫy ở cầu thang nhà hàng bác Tư, sợi dây buộc thùng hàng ở chợ Tết, dây điện máy chiếu ở rạp Sao Mai, và những lời chê bịa đặt (mũ bảo hiểm đen dán ngôi sao đỏ, phong bì 100.000 đồng). Những nơi gặp chuyện đều là những nơi đã nói KHÔNG với Quách Phát.
- `mt_quach` · `quach` · Phiên họp ở Uỷ ban: ông Quách xin lỗi mọi người (“Tôi chưa bao giờ muốn làm ai bị thương. Khang làm quá tay, mà tôi không ngăn cậu ta.”), dừng kế hoạch, trả tiền sửa các cửa hàng cũ. Uỷ ban nói KHÔNG với trung tâm thương mại.
- `mt_bakery` · `bakery` · Một tuần sau phiên họp, tấm biển FOR SALE được gỡ xuống. Tiệm bánh năm mươi năm của bà Hạnh mở cửa lại và mời cả phố ăn bánh. Anh Sang viết một lời nhận xét thật lòng: năm ngôi sao. Ông Quách cũng được bà Hạnh mời một chiếc bánh nóng.
- `mt_phong` · `phong` · Từ cậu bạn hay đoán vội, Phong thành người đồng đội luôn tự nhắc “Bằng chứng trước đã!”. Phong lập danh sách nghi phạm, mở con hạc thứ bảy, cùng em lập bảng hạc giấy. Đội thám tử Xứ Đông nhận thư mời tới Tokyo.
- `mt_thuha` · `thuha` · Chị Thu Hà không phải người gấp hạc: con hạc nhỏ trên bản nháp của chị ở thư viện là do Vy vẽ khi ngồi bàn bên cạnh. Chị viết bài báo hay nhất đời mình, nói hết sự thật về phố Bạch Đằng.
- `mt_long` · `long` · Bác Long, công an đã nghỉ hưu, nhờ bạn cũ ở đồn công an gửi ảnh đồ đạc của Khang, rồi giúp em trình bằng chứng ở phiên họp: “Bình tĩnh, rõ ràng, và đặt bằng chứng lên bàn.” Bác khen Vy: “Cháu còn dũng cảm hơn nhiều người lớn.”

**Sợi chỉ đỏ (`C.links`):** `[['cranes', 'quach'], ['cranes', 'bakery'], ['quach', 'bakery'], ['quach', 'long'], ['cranes', 'phong'], ['cranes', 'thuha'], ['cranes', 'long']]`
*(cranes–quach: Vy là con gái ông Quách; cranes–bakery: con hạc đầu tiên ở cửa sổ phòng bà Hạnh, cuối mùa Vy gấp hạc THANK YOU ở tiệm bánh; quach–bakery: Khang trả tiền cho những lời chê tiệm bánh; quach–long: bác Long đem ảnh đồ của Khang tới phiên họp; cranes–phong: Vy học cùng lớp Phong, Phong mở con hạc thứ bảy; cranes–thuha: con hạc trên bản nháp của chị Thu Hà; cranes–long: bác Long khen Vy dũng cảm. Sau vụ này cả sáu tuyến đều nối với nhau.)*

**Bài báo (`C.news`)** — no 7 · by Thu Ha · picture `mt_cranes` (số cuối của Mùa 1)
- headline: **The Old Shops Stay!** / Những cửa hàng cũ được ở lại!
- The town hall says NO to the shopping centre. The old shops stay on Bach Dang Street! / Uỷ ban nói KHÔNG với trung tâm thương mại. Những cửa hàng cũ được ở lại trên phố Bạch Đằng!
- The trouble at Tu’s Kitchen, the Tet market and Sao Mai Cinema isn’t an accident. Khang, an assistant at Quach Phat, is behind all of it. / Những rắc rối ở nhà hàng Bếp nhà Tư, chợ Tết và rạp Sao Mai không phải tai nạn. Khang, trợ lý của Quách Phát, đứng sau tất cả.
- Mr. Quach says sorry. His company stops the plan and pays to repair the old shops. / Ông Quách xin lỗi. Công ty ông dừng kế hoạch và trả tiền sửa những cửa hàng cũ.
- And the seven paper cranes? They come from Vy, a shy girl in class 6B. She loves her dad, and she loves our old street. Thank you, Vy! / Còn bảy con hạc giấy? Chúng là của Vy, một cô bé nhút nhát lớp 6B. Vy thương bố, và thương con phố cũ của chúng ta. Cảm ơn Vy!
- Hanh’s Bakery is open again. Come and try the cakes! / Tiệm bánh bà Hạnh đã mở cửa lại. Hãy đến ăn thử bánh nhé!
- next: **Mùa 2** — Một lá thư từ Tokyo mời Đội thám tử Xứ Đông tới cuộc thi rô-bốt. Những con rô-bốt biết đi trong đêm… Ai đứng sau? Lần này, Nam là nhân vật chính!

---

## 15. Từ cho `C.dict` (dự kiến; chạy bài kiểm tra để bổ sung từ còn thiếu)

Từ trong `C.vocab` (46 từ ở mục 10) đã có nghĩa. Tên riêng và chữ in hoa của hạc ở `C.names` (mục 1; thêm `A4`, `TOWN`, `HALL`, `TODAY`, `P.M.`, `PLEASE`, `WHITE`, `CRANE`, `PAPER`, `PACKS`, `THANK`, `YOU`, `YES`, `NO`, `BOOKS`, `ROBOT`, `CLUB`, `IN`, `OUT`, `Japan`, `Tokyo`, `Q`).
Dự kiến thêm: investigation=điều tra (investigation board = Bảng điều tra) · string / strings=sợi chỉ · seventh=thứ bảy (thứ tự) · step=bậc cửa · raincoat=áo mưa · hood=mũ trùm · cream=màu kem · thick=dày · thicker=dày hơn · white=trắng · tiny=nhỏ xíu · special=đặc biệt · piece=tờ, mẩu (a piece of paper) · light=ánh sáng · hold up=giơ lên · last=cuối cùng · window=cửa sổ · shop window=tủ kính bày hàng · line=dòng; gạch ngang · middle=ở giữa · letter=chữ cái; lá thư · letters=chữ cái · words=chữ, lời · note=lời nhắn · polite=lịch sự · company=công ty · records=hồ sơ (records room = phòng lưu trữ) · reception=quầy tiếp đón · lobby=sảnh · ward=phường · chairwoman=bà chủ tịch · speak=phát biểu, nói · ideas=ý kiến, ý tưởng · bring=mang theo · question=câu hỏi · answer=câu trả lời · build=xây · jobs=việc làm · cleaner=sạch hơn · bigger=to hơn · older=lâu đời hơn, già hơn · friendlier=thân thiện hơn · braver=dũng cảm hơn · dangerous=nguy hiểm · accident / accidents=tai nạn · stairs=cầu thang · cable=dây điện · box=thùng, hộp · envelope / envelopes=phong bì · star=ngôi sao · police=công an · station=đồn (police station) · things=đồ đạc · photo / photos=tấm ảnh · camera=máy ảnh · class=lớp · trophy room=phòng truyền thống · teal=xanh ngọc · shirt=áo sơ mi · pink=màu hồng · bag=cái cặp · glasses=kính · short=ngắn · tall=cao · small=nhỏ nhắn · quiet=ít nói, yên tĩnh · notices=để ý · everything=mọi thứ · secret / secrets=bí mật · afraid=sợ · angry=giận · busy=bận · sorry=xin lỗi · mistake=lỗi · hurt=bị thương · too far=quá tay (goes too far) · stop / stops=dừng, ngăn · together=cùng nhau · alone=một mình · hospital card=thẻ (visitor card = thẻ khách) · interviewing=đang phỏng vấn · doctor=bác sĩ · draft=bản nháp · draw / draws=vẽ · drawing=đang vẽ · picture=bức tranh · true=thật, đúng · false=sai · wrong=sai · rule=quy tắc · magazine=tạp chí · notebooks=cuốn sổ · pens=bút · card=bìa, thẻ · cake boxes=hộp bánh · seconds=giây · minutes=phút · half past=rưỡi · twenty to=kém hai mươi · ten past=hơn mười · fifty=năm mươi · seventy=bảy mươi · forty=bốn mươi · thirty=ba mươi · hundred / thousand=trăm / nghìn · post office=bưu điện · along=dọc theo · end=cuối · right / left=bên phải / bên trái · slowly=chậm · fast=nhanh · far=xa · sale=bán (for sale) · keep=giữ · sell / sells=bán · buy / buys=mua · come / comes=đến · wait / waits=đợi · waiting=đang chờ · open / opens=mở · closed=đóng cửa · Monday / Tuesday / Wednesday / Thursday / Friday / Saturday / Sunday=các thứ trong tuần · morning / afternoon / evening / night=buổi sáng / chiều / tối / đêm · today / tonight=hôm nay / tối nay · summer=mùa hè · contest=cuộc thi · countries=các nước · strange=lạ · happening=đang xảy ra · pack your bags=chuẩn bị hành lý · bags=hành lý, túi · dear=thân mến · see you=hẹn gặp lại · team=đội · newspaper=tờ báo · story=bài báo; câu chuyện · life=cuộc đời · best=hay nhất, tốt nhất · try=thử · free=miễn phí · everybody=mọi người · anybody=bất cứ ai · somebody / someone=ai đó · nobody=không ai · figure=cái bóng · face=khuôn mặt · goes away=đi mất · puts down=đặt xuống · writes=viết · neighbour=hàng xóm · quietly=khẽ · shout=la hét · run=chạy · sit down=ngồi xuống · turn off=tắt · phone=điện thoại · dad=bố · girl=cô bé · little=bé nhỏ · daughter (vocab) · son=con trai · sister=chị, em gái · different=khác · same=giống nhau · fit=khớp · think=nghĩ · remember=nhớ · know=biết · thinking=suy nghĩ · enough=đủ · everything=mọi thứ.
*(Danh sách để người dựng đối chiếu; bài kiểm tra từ điển trong `tests/content.test.js` sẽ chỉ ra từ còn thiếu.)*

---

## 16. Vì sao vụ này công bằng (để người duyệt kiểm tra)

- **Câu hỏi 1 (ai đứng sau mọi chuyện) không có bất ngờ giấu giếm:** người chơi đã biết Khang từ Vụ 4, 6, 7. Vụ này dạy cách **nối** manh mối: danh thiếp (Khang là trợ lý Quách Phát), lời Lực (Khang trả tiền gây chuyện), lịch phát sóng (Khang nói dối). Chứng cứ mới, chắc chắn: **bản kế hoạch chính Quách Phát nộp** (“Khang, our assistant”), và **ảnh công an** chụp mũ bảo hiểm đen có ngôi sao đỏ, đúng như anh Sang tả, cùng xấp thiệp vàng giống tấm thiệp chê ở chuyện nhỏ `review`. Ba thử thách `contra` bắt lời ông Quách bằng chứng cứ, không bằng đoán.
- **Câu hỏi 2 (ai gấp hạc):** manh mối then chốt là **chữ A có chấm**, cho thấy rõ từ chương 1 (`mt_q_dot`) trên cả bảy con hạc.
  - **Anh Tuấn** bị nghi vì gấp bìa trắng mỗi ngày, viết bảng giá chữ in hoa màu xanh, có mặt hôm con hạc SAVE. Bị loại vì: sổ phụ việc (cả ngày ở tiệm hôm khu vui chơi, khớp ghi chú `td_tuan` của Vụ 3), chữ A trên bảng giá có gạch ngang (`mt_q_menu`), và cô Kim thấy người đặt hạc sáng nay “nhỏ nhắn”, còn anh rất cao.
  - **Chị Thu Hà** bị nghi vì bút mực xanh, mê chụp hạc, con hạc trên bản nháp. Bị loại vì: thẻ khách bệnh viện (ra 12:40, con hạc SHOPS tìm thấy 12:30; khớp ghi chú `st_thuha`), tới rạp Sao Mai lúc 9:15 sau khi con hạc đã được tìm thấy (khớp `fm_thuha`), chữ A trong sổ có gạch ngang, tóc ngắn khác bạn gái trong ảnh 4:47.
  - **Nam** bị nghi vì luôn có mặt ở chỗ có hạc với máy ảnh, mua giấy trắng. Bị loại vì: ảnh đội rô-bốt 9:50 (khớp `tt_nam`), chính Nam chụp ảnh 4:47, chữ A trong dòng “NAM 6A” của sổ đặt hàng có gạch ngang; giấy Nam mua là giấy A4, không có dấu hạc.
  - **Vy** được chỉ ra bằng hai chứng cứ độc lập (cả hai đều được chấp nhận ở bước `accuse`): **sổ khách** (chữ A có chấm trong tên QUACH TUONG VY do chính Vy viết) và **ảnh 4:47** (cặp hồng treo ngôi sao giấy, đúng chiếc cặp Vy mang ở sảnh Uỷ ban, mà bạn đã thấy ở chương 3 trước khi phải chọn). Củng cố thêm: giấy White Crane chỉ “một cô bé ít nói, tóc dài” mua mỗi sáng Chủ nhật lúc 7:30 ở ngay cạnh tiệm bánh (giải thích con hạc SAVE sáng Chủ nhật); dòng đặt giấy chữ A có chấm viết sáng nay, đúng lúc cô Kim thấy người áo mưa nhỏ nhắn viết ở cửa hiệu sách; mặt trong con hạc thứ bảy là giấy của Quách Phát, và sổ khách cho biết Vy là con gái ông Quách. Bảng `mt_cranetable` cho thấy cột Vy là cột duy nhất không có chữ NO.
- **Phim mở đầu** cho thấy cái bóng viết vào cuốn sổ ở cửa hiệu sách trước khi đặt hạc: trẻ tinh mắt có thể nối ngay với sổ đặt hàng ở chương 2.
- **Không có thì quá khứ trong tiếng Anh;** chuyện cũ kể bằng lời dẫn tiếng Việt hoặc hiện tại đơn kiểu kể chuyện.
- **Giọng kết thúc dịu dàng:** Vy không phải kẻ xấu. Bước `accuse` hỏi “Ai là người gấp hạc giấy?”, không dùng từ “thủ phạm”. Sau khi chọn đúng, Vy tự nói ra, được Lan ôm, được bác Long khen dũng cảm; ở phiên họp chính Vy đặt con hạc trước mặt bố. Không ai bị phạt; ông Quách tự nhận lỗi và sửa sai. Những người bị thương ở các vụ trước (bác Tư, bà Năm, anh Quân) đều đã khoẻ.

---

## 17. Ghi chú cho người dựng (`data.js`, `story.js`, `art.js`)

- **Hình manh mối (`TT.art.clues`)**, 15 hình theo mã:
  - `mt_crane7`: con hạc giấy màu kem, to hơn, trên bậc đá ướt; chữ xanh TODAY · 4 P.M. · TOWN HALL, chữ A có chấm.
  - `mt_card`, `mt_luc`, `mt_schedule`: vẽ lại giống hình `rc_card`, `tt_luc`, `fm_schedule` của Vụ 4, 6, 7 (có thể gọi lại hàm vẽ của các vụ ấy nếu đã nạp, nếu không thì vẽ bản đơn giản), thêm một cái ghim đỏ ở mép trên để thấy đây là bản sao trên Bảng điều tra.
  - `mt_cranes` (ảnh bìa của vụ và của báo số 7): bảy con hạc trắng xếp hàng (con cuối màu kem), mỗi con một chữ; một kính lúp phóng to chữ A có **chấm** ở giữa.
  - `mt_menu_art` (chỉ cho `mt_q_menu`): bên trái là bảng giá phấn xanh của anh Tuấn, phóng to chữ A có **gạch ngang**; bên phải là cánh hạc, phóng to chữ A có **chấm**.
  - `mt_worklist`: trang sổ kẻ ô viết tay, đầu ghi HANH’S BAKERY — HELPERS’ BOOK, dòng “Tuan 7:00 – 6:00 · All day!”.
  - `mt_pass`: thẻ khách bệnh viện có dây đeo, ô IN 9:00 và OUT 12:40, tên Thu Ha.
  - `mt_robot`: ảnh đội rô-bốt (bốn bạn và một con rô-bốt nhỏ đang nhảy), góc dưới ghi ROBOT CLUB · 9:50 a.m.
  - `mt_photo447`: ảnh phòng truyền thống, kệ cúp vàng; ở góc phải một bạn gái tóc dài, áo xanh ngọc `#7ec8c0`, cúi đầu gấp hạc trắng (không thấy rõ mặt); cạnh đó chiếc cặp hồng `#e86aa0` treo ngôi sao giấy trắng; góc ảnh ghi THU 4:47 PM.
  - `mt_paper`: tờ giấy trắng giơ trước cửa sổ, góc có con hạc nhỏ mờ (dấu White Crane).
  - `mt_order`: trang sổ đặt hàng ba dòng: “ROBOT WORLD MAGAZINE, No. 12 — NAM 6A” mực đen (A gạch ngang), “5 BLUE PENS — THU HA” mực xanh (A gạch ngang), “WHITE CRANE PAPER · 2 PACKS · PLEASE!” mực xanh (A có chấm, vài chữ A được khoanh mờ).
  - `mt_inside`: tờ giấy màu kem mở phẳng, còn nếp gấp chéo, đầu thư in logo hình toà nhà và chữ QUACH PHAT COMPANY, các dòng viết tay của `mt_insidedoc`.
  - `mt_visitors`: trang sổ khách, dòng “QUACH TUONG VY (6B) — with my dad” mực xanh, chữ A có chấm, các dòng khác chữ thường.
  - `mt_plan`: tập hồ sơ bìa xanh mở ở trang bảng, cột Answer toàn chữ NO đỏ, cột cuối lặp “Khang, our assistant”.
  - `mt_helmet`: ảnh chụp trên bàn công an: mũ bảo hiểm to màu đen dán ngôi sao đỏ, xấp thiệp vàng, ba phong bì ghi 100,000; một tấm biển nhỏ “POLICE”.
- **Phim mở đầu**: không câu nào chứa chuỗi “vy” (không dùng *heavy*, *navy*…). Cái bóng dùng `culprit` mặc áo mưa dài có mũ trùm (giống kiểu bóng đen các vụ trước). Thing `mt_step` có `when: ['flag:mt_intro']` để con hạc không có sẵn trước khi phim đặt nó xuống.
- **Người mới**: `thanh`, `ngoc`, `diep` khai hình trong `data.js` (mục 2). `cokim`, `sang` chép đúng hình của `cases/review/data.js` với `||`. Ông Quách, Vy, bà Năm, bác Tư dùng hình trong `cases/chung.js`.
- **Một người, nhiều thing**: Lan có `mt_lan1` (mt_home, ch=1), `mt_lan3` (mt_street, ch=3), `mt_lan4` (mt_lobby, ch>=4); Phong có `mt_phong1` (mt_home, ch=1) và `mt_phong_l` (mt_lobby, ch>=3); bác Long có `mt_longa` (mt_archive, ch=3) và `mt_long4` (mt_lobby, ch>=4); ông Quách có `mt_quach` (mt_lobby, ch=3) và `mt_quach4` (mt_meeting, ch>=4); bà Hạnh có `mt_hanh` (mt_street, ch=2) và `mt_hanh4` (mt_meeting, ch>=4); anh Tuấn, chị Thu Hà, Nam có thing ở phố (ch=2) và ở sảnh (ch>=4). Không bao giờ có hai thing của cùng một người hiện cùng lúc trong một phòng.
- **Bạn đi cùng nói ở mọi phòng**: trong các nhịp, Lan và Phong nói được dù không đứng ở đó (như các vụ trước). Nhân vật khác chỉ nói ở nhịp của chính thing của họ, trừ cảnh cuối chương và nhịp ở phòng họp (nơi họ đều có mặt).
- **Mã**: mọi phòng, manh mối, nhịp, cờ, thử thách, tài liệu, bài học, ghi chú bắt đầu bằng `mt_`. Mã lời khai không cần tiền tố, như các vụ trước (`tuan_bakery`, `quach_khang`…), không trùng mã lời khai của vụ khác. Đồ và kiểu tự vẽ bắt đầu bằng `meeting_`.
- **Tiếng Anh tránh dạng -ed:** “closed” là tính từ như Vụ 5, 7; không dùng “sold out” (dùng “There isn’t any White Crane paper today”), không dùng “paid” (dùng “pays”), không dùng “used”, “named”, “called”. Chú ý các câu “You’re braver than your dad”, “Khang goes too far”: hiện tại đơn.
- **Lệnh kiểm tra (chỉ khi dựng code, không chạy lúc viết kịch bản):** `ONLY=meeting node --test tests/content.test.js tests/rooms.test.js` và `node tools/choi-thu.js meeting <thư mục ảnh>`. Toạ độ ở mục 3, 6 đặt để người không đứng trong đồ đạc: ông Thanh và cô Ngọc **phía trên** quầy; người ở phòng họp đứng trên hoặc dưới bàn dài; Vy bên trái ghế dài; Lan (chương 3) dưới cột biển chỉ đường.
