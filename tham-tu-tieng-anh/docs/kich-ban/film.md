# Vụ 7 — The Match That Never Was / Trận bóng không có thật (kịch bản)

Mã vụ: `film` · tiền tố manh mối, phòng, nhịp (beat), cờ (flag), thử thách: `fm_` · tên đồ đạc và kiểu sàn/tường tự vẽ: `film_…`
Đã đối chiếu với `docs/kich-ban/00-chung.md` (tên, hạt giống, con hạc, tiền tố, ngữ pháp) và với `rules()` trong `tests/content.test.js` (dòng `film` của bảng `ALL`: 4 phòng, 2 chương, 3 nghi phạm, 5–8 manh mối, 14–20 từ, 2–3 bài học, 24–34 thử thách). Không cần sửa dòng ấy.

**Ngữ pháp được dùng (tới Unit 7):** hiện tại đơn, trạng từ tần suất, there is / there are, giới từ chỉ vị trí, ’s, hiện tại tiếp diễn, tả người, chỉ đường, so sánh hơn, a / some / many / much, must / mustn’t, should / shouldn’t, some / any, **câu hỏi Wh- (What, When, What time, Where, Who, Why, How, How often)**, **and / but / so / because**, can / can’t, câu mệnh lệnh, let’s.
**Không có thì quá khứ** (không was / were / did / -ed quá khứ). Chuyện tối thứ Sáu kể bằng lời dẫn tiếng Việt, hoặc bằng hiện tại đơn kiểu “kể chuyện” như các vụ trước (*At eight o’clock I’m watching the football*). Không dùng bị động (*is put off*): nói *The match is off* (trận đấu bị hoãn). Tính từ *closed* (rạp đóng cửa) dùng như Vụ 5 (*the glass case is closed*).

---

## 1. Thẻ vụ án

| Trường | Giá trị |
|---|---|
| id | `film` |
| title / titleVi | The Match That Never Was / Trận bóng không có thật *(tên cố định theo 00-chung.md; đây là chữ “Was” duy nhất, chỉ ở tên vụ trên bản đồ, không có trong lời thoại, thử thách, chương hay bài báo)* |
| grade · unit · order · size | 6 · 7 · 7 · `short` |
| place | `cinema` (Rạp chiếu phim) |
| after | `['tet']` |
| minutes | 30 |
| cover | `fm_schedule` |
| culprit | `khang` |
| start | `{ room: 'fm_lobby', x: 12.8, y: 6.6 }` (ngay trong cửa trước của sảnh rạp) |
| focus | Chương trình TV và kênh TV: What’s on? It’s on at eight on Sport TV · Câu hỏi Wh-: What, When, What time, Where, Who, Why, How, How often · Nối ý bằng and / but / so / because |
| blurb | Sáng thứ Bảy, rạp Sao Mai chiếu bộ phim tài liệu về những con phố cũ của Hải Dương. Nhưng trước giờ chiếu, anh kỹ thuật viên Quân bị điện giật khi bật máy chiếu: dây điện bị cắt cố ý. Một người khẳng định tối hôm trước mình ở nhà xem trực tiếp trận bóng, còn kể rõ ai ghi bàn. Nhưng trận bóng ấy có thật không? |
| names (tên riêng, không cần nghĩa) | Quan, Kien, Tram, Tuyet, Khang, Long, Mai, Lan, Phong, Nam, Minh, Vy, Thu, Ha, Hanh, Tu, Tien, Hai, Duong, Dinh, Bach, Dang, Quach, Phat, Xu, Dong, Sao, Max, Mr, Mrs, Ms, SAVE, THE, OLD, SHOPS, ON, BACH, DANG, STREET, OFF, LIVE, HANH, VND |
| ranks (32 thử thách × 10 = tối đa 320) | 0 Thám tử tập sự · 170 Thám tử nhí · 240 Thám tử tài ba · 280 Thám tử lừng danh |

**Mẹo của vụ:** chứng cứ ngoại phạm bằng TV. Tối thứ Sáu, rạp đóng cửa. Lúc 8 giờ, giữa trời mưa, một người mặc áo mưa dài màu tối mở cửa sau bằng một sợi dây thép nhỏ, lấy chìa khoá phòng máy chiếu trên móc, cắt một đoạn vỏ dây điện của máy chiếu, rồi 8 giờ 30 bỏ chạy. Sáng thứ Bảy, anh Quân bật máy và chạm vào chỗ dây hở: bị điện giật nhẹ.
Ba người có lý do muốn bộ phim không được chiếu, và cả ba đều kể mình ở đâu lúc 8 giờ tối thứ Sáu **bằng một chương trình TV**:
- Ông **Kiên**, chủ rạp: “Tôi đang **ở trên TV**, chương trình trực tiếp *Xu Dong Tonight*, 8:00–8:30.” → **thật** (lịch phát sóng ghi LIVE, có tên ông; chị Thu Hà xem ông trên TV).
- Cô **Trâm**, bán bỏng ngô: “Tôi ở nhà bà Hạnh, cùng bà xem *Happy Kitchen*.” → **thật** (Lan ở đó; giấy ghi tiền của bà Hạnh 8:35).
- **Khang**, người của Công ty Quách Phát: “Tôi ở nhà, xem **trực tiếp trận bóng** Hải Dương – Nam Định trên Sport TV. Tiến, số 9, ghi hai bàn!” → **bịa**. Tối đó trận đấu **bị hoãn vì mưa to ở Nam Định**, Sport TV phát chương trình bơi lội. Khang lấy tên cầu thủ từ trang TV của tờ báo thứ Năm, đúng trang báo hắn đánh rơi dưới gầm bàn máy chiếu.

Hai mảnh khớp vào nhau: **trang TV ướt** (trang 7, báo *Xu Dong News* thứ Năm, dòng bóng đá được khoanh bút) nằm dưới gầm bàn máy chiếu; và **tờ báo Khang kẹp dưới nách** lại thiếu đúng trang 7, mép rách khớp khít. Lịch phát sóng thật (`fm_schedule`) phá chứng cứ ngoại phạm của Khang. Gợi ý công bằng có từ chương 1: bà Tuyết ở hẻm sau xem Sport TV, kể lúc 8 giờ “chương trình của bà là bơi lội”.

---

## 2. Nhân vật

| Mã | Tên hiện trong game | Vai (role) | Nghi phạm? | Ghi chú tính cách |
|---|---|---|---|---|
| `me` | (thám tử, người chơi) | | | nói “I”, được gọi là “detective” |
| `quan` | Quan | kỹ thuật viên rạp Sao Mai | | khoảng 25 tuổi, mê phim, hiền, nhiệt tình; **tự làm** bộ phim tài liệu *Our Old Streets* trong thời gian rảnh. Bị điện giật nhẹ lúc 8:10, ngất một lúc, **bỏng nhẹ tay phải; cấp cứu đã khám, băng lại, anh không sao**. Chỉ lo phim không được chiếu |
| `kien` (mới) | Mr. Kien | chủ rạp Sao Mai | **có** | ngoài năm mươi, tóc chải mượt, áo vest nâu cũ, tay lúc nào cũng cầm chùm chìa khoá; yêu cái rạp sáu mươi năm tuổi nhưng rạp vắng, thiếu tiền; Quách Phát hỏi mua rạp, ông đang phân vân; sợ bộ phim làm công ty giận, từng bảo Quân “đừng chiếu”. Tối thứ Sáu lên TV trực tiếp. Hay than thở, nhưng tốt bụng |
| `tram` (mới) | Ms. Tram | cô bán bỏng ngô, nước, bánh ở quầy trong sảnh | **có** | bốn mươi tuổi, nhanh nhảu, nói to, tạp dề vàng; **ủng hộ** trung tâm thương mại (mơ có một quán cà phê to); không thích bộ phim; có chìa khoá cửa sau; áo mưa dài **màu vàng**, ướt vì sáng nay trời mưa lâm râm. Tối thứ Sáu ở nhà bà Hạnh mua 60 cái bánh nhỏ cho học sinh |
| `khang` | Khang | người của Công ty Quách Phát | **có — thủ phạm** | mũ lưỡi trai đen, áo khoác tối màu, kẹp tờ báo cuộn dưới nách; lần này không giả làm ai: tự tin, láo, giọng giễu cợt; tới “bàn chuyện mua rạp” với ông Kiên. Ở vụ nhà hàng đã chạy thoát, ở chợ Tết bị Lực khai ra, nhưng chưa có bằng chứng đủ chắc nên vẫn đi lại tự do. Cuối vụ bị bắt, **không nói ai thuê** |
| `tuyet` (mới) | Mrs. Tuyet | bà bán nước chè ở hẻm sau rạp | | hơn bảy mươi tuổi, vui tính, gọi thám tử là “little detective”; tối nào cũng ngồi quán, xem TV (chiếc TV nhỏ để kênh Sport TV); biết giờ nhờ chương trình TV |
| `mai` | Ms. Mai | cô chủ nhiệm 6A | | dẫn hai lớp; là người đầu tiên vào phòng chiếu lúc 8:30 xếp chỗ: hàng ghế đầu khi ấy còn trống |
| `long` | Mr. Long | bác bảo vệ trường, công an đã nghỉ hưu | | tới lúc 9 giờ mang nước cho hai lớp; nhận ra mẹo mở khoá bằng dây thép (như ở nhà hàng); dạy Phong “nghĩ thôi chưa đủ, phải có bằng chứng”; cuối vụ chặn cửa sau, giúp công an bắt Khang |
| `lan` | Lan | 6A, bạn thân | | giàu cảm xúc; sau Tết tiệm bánh vẫn vắng, bố mẹ vẫn tính bán; tối thứ Sáu ở nhà làm bài tập bên cạnh bà và cô Trâm; đọc ra cả câu trên những con hạc |
| `phong` | Phong | 6B, “thám tử” tự phong | | vẫn nhanh nhảu: chương 1 đổ cho ông Kiên, nhưng lần này **nêu được một ý thông minh** (chương trình có thể không phát trực tiếp); chương 2 muốn bắt ngay Khang, bị bác Long nhắc phải có bằng chứng; chính Phong **ghép trang báo ướt vào tờ báo của Khang**; cuối vụ: “Lần này tớ muốn có bằng chứng thật” và đề nghị lập **Đội thám tử Xứ Đông** |
| `minh` | Minh | 6A, cao, mê thể thao | | thứ Sáu nào cũng xem bóng đá; buồn vì tối thứ Sáu trận đấu bị hoãn vì mưa |
| `nam` | Nam | 6A, đeo kính, mê máy ảnh, rô-bốt | | chỉ có câu idle (ở phòng chiếu lúc con hạc xuất hiện) |
| `vy` | Vy | 6B | | ít nói, đứng ở lối đi bên trái, sát đầu hàng ghế đầu, vuốt phẳng một tờ giấy trắng; một câu: muốn xem những con phố cũ “trước khi chúng mất đi” |
| `thuha` | Thu Ha | phóng viên *Báo Phố Bạch Đằng* | | **9 giờ 15 mới tới** (sau khi con hạc đã được tìm thấy lúc 8:45); mang danh sách các kênh TV gửi toà báo mỗi sáng (những chương trình đã thật sự phát tối hôm trước); tối thứ Sáu xem ông Kiên trên TV ở toà báo |

Đúng 3 người `suspect: true`: `kien`, `tram`, `khang`.
Bà Hạnh, bác Tư, bà Năm chỉ được nhắc (họ xuất hiện trong bộ phim của anh Quân), không cần khai trong `C.people`.

Hình tạm cho nhân vật mới (khai trong `data.js`: `TT.cast.looks.<mã> = TT.cast.looks.<mã> || {…}`):
- `kien`: nam, người lớn, da `#e0b088`, tóc muối tiêu `#6d6a66` kiểu `short`, áo vest nâu `#8a6a4a`, quần `#3a3530`, không kính, không ria (để khác bác Long, ông Quách).
- `tram`: nữ, người lớn, da `#f0c49c`, tóc đen `#2a1d16` kiểu `pony`, áo đỏ cam `#e0503c`, quần `#3a3f55`, tạp dề vàng `#f2d16b`.
- `tuyet`: nữ, người lớn (già), da `#e2b089`, tóc bạc `#cfcfd4` kiểu `bun`, áo xanh lá nhạt `#6f9a64`, quần `#2f2a28`, kính.
(`quan`, `khang`, `vy` đã có hình trong `cases/chung.js`.)

---

## 3. Bốn phòng (rạp Sao Mai, cuối phố Bạch Đằng)

Bản đồ: `fm_lobby` (sảnh, ở giữa) ↔ (phải) `fm_hall` · ↔ (trên, cầu thang) `fm_booth` · ↔ (trái) `fm_lane`.
Mỗi phòng dùng kiểu sàn/tường **do vụ này tự đăng ký** (`film_…`), nên không trùng nơi nào.

### `fm_lobby` — Cinema Lobby / Sảnh rạp Sao Mai (trong nhà, phòng bắt đầu)
- Sàn `film_carpet` (thảm rạp cũ màu đỏ rượu, hoa văn vàng nhạt hình quả trám, sờn ở giữa) · tường `film_posters` (tường đỏ sẫm, những áp phích phim cũ đóng khung, đèn tường bằng đồng), màu tường `#6b2a33`.
- Cửa: tường trái (0, 4) → `fm_lane` (tới 10, 1), nhãn “Back Lane”; tường trên (10, 0) → `fm_booth` (tới 10, 7), nhãn “Projection Room”; tường phải (19, 4) → `fm_hall` (tới 1, 4), nhãn “Cinema Hall”.
- Đồ đạc:
  - `film_tv` — TV nhỏ treo tường, góc màn hình chữ KIDS TV (phẳng, trên tường). **Bấm được** (`fm_tv`), (2.6, 0.7), 1.4 × 0.8.
  - `film_coat` — chiếc móc treo với áo mưa dài màu vàng, gấu áo nhỏ nước (phẳng, trên tường). **Bấm được** (`fm_coat`), (6.8, 0.7), 0.8 × 0.9.
  - `film_snack` — quầy đồ ăn vặt: máy bỏng ngô kính đỏ, khay bánh nhỏ, biển “SNACKS”; bên phải quầy có cái móc nhỏ treo **một chiếc chìa khoá** (vẽ luôn trong hình quầy). (4.6, 3.4), 3.6 × 0.9 (rắn), không bấm.
  - `film_poster` — tấm áp phích đứng trên giá: “OUR OLD STREETS — a film by Quan”, hình một con phố cũ có tiệm bánh. **Bấm được** (`fm_poster`, chỉ idle), (14.0, 1.4), 1.4 × 0.8.
  - `bench` (8.0, 6.9), 2.4 × 0.7 · `film_ticket` — quầy vé gỗ, biển “TICKETS” (16.6, 6.6), 2.8 × 0.9 (rắn) · `film_frontdoor` — cửa kính hai cánh, biển “SAO MAI CINEMA” (phẳng, sát tường dưới) (12.8, 7.6), 2.6 × 0.6, trang trí · `plant` (18.4, 1.5) · `plant` (1.5, 7.0). Không đặt gì ở x 9–11 sát tường trên (cửa cầu thang).
- Người: cô Trâm (4.6, 2.4) **sau quầy** (phía trên quầy) · anh Quân (9.6, 6.9), đứng ở đầu bên phải ghế dài · Phong (16.0, 3.8) · Khang (12.4, 2.8, chỉ chương 2) bên trái tấm áp phích · chị Thu Hà (6.8, 5.4, chỉ chương 2).

### `fm_hall` — Cinema Hall / Phòng chiếu phim (trong nhà, tối vừa)
- Sàn `film_aisle` (thảm xanh tím than, lối đi giữa sáng hơn, những ngọn đèn nhỏ sát chân bậc) · tường `film_screen` (màn ảnh trắng lớn chạy ngang tường trên, hai bên rèm nhung đỏ), màu tường `#2a2440`.
- Cửa: tường trái (0, 4) → `fm_lobby` (tới 18, 4), nhãn “Lobby”.
- Đồ đạc (ghế đỏ xếp ba hàng; lối đi giữa x 8.5–11, lối bên trái x 1–3.5, lối bên phải x 16.5–19):
  - `film_seats` — một dãy ghế nhung đỏ (rắn): hàng đầu (6.0, 2.4) 5.0 × 0.8 và (13.2, 2.4) 4.4 × 0.8 · hàng giữa (6.0, 4.2) 5.0 × 0.8 và (13.6, 4.2) 5.2 × 0.8 · hàng sau (6.0, 5.8) 5.0 × 0.8 và (13.6, 5.8) 5.2 × 0.8.
  - `film_seat` — **một chiếc ghế lẻ** cuối hàng đầu bên phải (đồ của phòng), (16.0, 2.4), 0.8 × 0.8.
  - `film_crane` — con hạc giấy trắng nhỏ trên lưng chiếc ghế lẻ ấy. **Bấm được** (`fm_seat`), cùng chỗ với ghế (16.0, 2.4), 0.8 × 0.82 (sâu hơn ghế một chút để được vẽ sau ghế), when `['!clue:fm_crane']`: biến mất ngay khi con hạc đã vào sổ tay.
  - `plant` (18.4, 7.3).
- Người: Vy (2.4, 2.6) đứng ở lối bên trái, sát đầu hàng ghế đầu · Nam (2.4, 5.0) · Lan (17.6, 3.2) lối bên phải, gần chiếc ghế có con hạc · Minh (17.6, 5.6) · cô Mai (9.8, 7.0) cuối lối đi giữa.

### `fm_booth` — Projection Room / Phòng máy chiếu (trong nhà, trên lầu, nơi xảy ra vụ án)
- Sàn `film_boards` (ván gỗ sơn xanh xám đã bạc, vài chỗ tróc sơn) · tường `film_booth` (tường xám than, dây điện chạy dọc chân tường, áp phích cuộn phim cũ), màu tường `#4a4f55`.
- Cửa: tường dưới (10, 8) → `fm_lobby` (tới 10, 1), nhãn “Lobby” (cầu thang xuống).
- Đồ đạc:
  - `film_window` — ô cửa sổ vuông nhỏ nhìn xuống phòng chiếu, có vệt sáng (phẳng, trên tường) (9.0, 0.6), 1.2 × 0.7, trang trí.
  - `film_projector` — máy chiếu cũ to trên bàn sắt, hai cuộn phim tròn, ống kính chĩa về ô cửa sổ. **Bấm được** (`fm_projector`, chỉ idle), (9.0, 2.6), 2.4 × 1.2 (rắn).
  - `film_cable` — sợi dây điện đen chạy trên sàn từ máy chiếu sang phải; ở giữa có một đoạn hở lõi đồng (phẳng, đi qua được). **Bấm được** (`fm_cable`), (11.4, 3.0), 1.8 × 0.5.
  - `film_page` — một tờ giấy báo nhàu, loang vết nước, nằm giữa hai chân bàn máy chiếu (phẳng). **Bấm được** (`fm_page`), (9.0, 3.0), 0.7 × 0.4. (Không chồng lên dây điện: dây trải x 10.5–12.3; không chồng lên máy chiếu: máy chiếu ở y ≤ 2.6.)
  - `film_checklist` — bìa kẹp giấy trên tường: “PROJECTOR CHECK” (phẳng). **Bấm được** (`fm_check`), (13.4, 0.7), 1.0 × 0.8.
  - `film_switch` — hộp cầu dao điện màu xám, cần gạt đang ở “OFF” (phẳng, trên tường) (15.6, 0.7), 1.0 × 0.8, trang trí.
  - `film_reels` — giá gỗ chất đầy hộp phim tròn bằng sắt (3.4, 1.6), 2.6 × 1.0 (rắn) · `stool` (16.4, 5.8) · `box` (3.2, 6.6).
- Người: ông Kiên (14.6, 3.8).

### `fm_lane` — Back Lane / Hẻm sau rạp (ngoài trời, nền ướt sau mưa)
- Sàn `film_wetstone` (đá lát xám sẫm, ướt bóng, vài vũng nước nhỏ phản chiếu ánh sáng) · xung quanh `film_lane` (phía trên là mặt sau của rạp: tường vàng cũ bong tróc, cánh cửa sau bằng sắt sơn xanh, mái tôn nhỏ; hai bên là tường nhà hàng xóm, dây điện chằng chịt trên cao).
- Cửa: tường trên (10, 0) → `fm_lobby` (tới 1, 4), nhãn “Back Door” (cửa sau của rạp).
- Đồ đạc:
  - `film_lock` — ổ khoá cửa sau, có vết xước sáng (phẳng, trên tường, ngay bên phải cửa). **Bấm được** (`fm_lock`), (11.4, 0.7), 0.7 × 0.7.
  - `film_teastall` — quán nước chè: mái bạt xanh, bàn thấp, ấm chè, chiếc TV nhỏ góc màn hình chữ SPORT TV. **Bấm được** (`fm_stall`, chỉ idle), (5.0, 4.0), 3.6 × 1.4 (rắn).
  - `stool` (4.0, 5.8) · `stool` (5.8, 5.8) · `puddle` (12.8, 4.8) · `puddle` (15.6, 6.8) · `film_bin` — thùng rác xanh có nắp (16.8, 2.0), 1.0 × 0.9.
- Người: bà Tuyết (7.4, 5.4) bên phải quán · bác Long (12.8, 2.4, chỉ chương 2) cạnh cửa sau.

### Đồ đạc và kiểu mới vụ này tự vẽ (`art.js`)
Đồ: `film_tv`, `film_coat`, `film_snack`, `film_poster`, `film_ticket`, `film_frontdoor`, `film_seats`, `film_seat`, `film_crane`, `film_window`, `film_projector`, `film_cable`, `film_page`, `film_checklist`, `film_switch`, `film_reels`, `film_lock`, `film_teastall`, `film_bin`.
Kiểu: sàn `film_carpet`, `film_aisle`, `film_boards`, `film_wetstone`; tường `film_posters`, `film_screen`, `film_booth`; xung quanh `film_lane`.
Hình manh mối (`TT.art.clues`): `fm_cable`, `fm_page`, `fm_wire`, `fm_crane`, `fm_paper`, `fm_receipt`, `fm_schedule`; thêm hình cho thử thách: `fm_fit` (hai mép giấy rách ghép khít). Chi tiết hình ở mục 17.

---

## 4. Phim mở đầu (`C.opening`)

- room `fm_booth` · when `['Friday, 8:00 p.m.', 'Thứ Sáu, 8 giờ tối']` · light 0.6 (tối, chỉ có ánh đèn đường qua ô cửa sổ).
- cast: `quan { x: 10, y: 8.4, dir: 'up', hidden: true }` · `culprit { x: 10, y: 8.4, dir: 'up', hidden: true }` (bóng đen bình thường: người mặc áo mưa).
- items: `page { prop: 'film_page', x: 11.4, y: 4.6, w: 0.5, h: 0.3, hidden: true }`.

| # | Bước | Chữ (EN / VI) |
|---|---|---|
| 1 | sfx `tense` | |
| 2 | line | Friday evening. It’s raining, and the old cinema is closed. / Tối thứ Sáu. Trời đang mưa, rạp chiếu phim cũ đóng cửa. |
| 3 | sfx `creak`; show culprit; walk culprit → (10, 6.2), (10.6, 3.6), 1.4 | |
| 4 | line | Someone in a long raincoat is in the projection room. / Có ai đó mặc áo mưa dài đang ở trong phòng máy chiếu. |
| 5 | face culprit `up`; sfx `click`; wait 0.6 | |
| 6 | line | Snip! Something happens to the projector cable… / Tách! Có chuyện gì đó với dây điện của máy chiếu… |
| 7 | show page; fall page (9.0, 3.0) | |
| 8 | line | A piece of paper falls under the table. The figure doesn’t see it. / Một mẩu giấy rơi xuống gầm bàn. Cái bóng không nhìn thấy. |
| 9 | walk culprit → (10, 6.2), (10, 8.4), 2.0; hide culprit; sfx `creak` | |
| 10 | light 0.1 | |
| 11 | line | Saturday morning, ten past eight. Quan, the technician, turns on the projector. / Sáng thứ Bảy, 8 giờ 10. Anh Quân, kỹ thuật viên, bật máy chiếu. |
| 12 | show quan; walk quan → (10, 6.2), (10.6, 3.6), 1.6 | |
| 13 | together: flash, shake 0.7, sfx `thud` | |
| 14 | line | Zap! A small electric shock! Quan falls down. / Xẹt! Điện giật nhẹ! Anh Quân ngã xuống. |
| 15 | line | Quan closes his eyes for a moment. Then he opens them. He’s OK, but his hand hurts. / Anh Quân ngất đi một lúc. Rồi anh mở mắt ra. Anh không sao, chỉ đau tay. |
| 16 | wait 0.5; clear | |

Không câu nào chứa tên thủ phạm (kiểm tra chuỗi “khang”: không có). Dài khoảng 40 giây.
Phim cho trẻ tinh mắt thấy ba điều công bằng: kẻ gian mặc **áo mưa dài**, có việc gì đó ở **dây điện**, và một **mẩu giấy rơi dưới gầm bàn** (nằm đúng chỗ tờ báo ướt trong phòng).
Lưu ý dựng: máy phim không có bước “người ngã”; như Vụ 5, chỉ chớp sáng, rung hình và có chữ “Quan falls down”. Không có tiếng “xẹt” riêng: dùng `flash` + `thud`.

---

## 5. Mở đầu (`C.intro`) — ở `fm_lobby`

1. nar: Sáng thứ Bảy. Rạp Sao Mai, rạp chiếu phim sáu mươi năm tuổi ở cuối phố Bạch Đằng, hôm nay chiếu miễn phí một bộ phim tài liệu cho lớp 6A và 6B. Cô Mai dẫn hai lớp tới rạp lúc 8 giờ 25.
2. doc `fm_flyer`
3. vocab `cinema`, `documentary`
4. nar: Nhưng vừa tới cửa, bạn đã thấy một chiếc xe cấp cứu đỗ trước rạp. Trong sảnh, anh kỹ thuật viên Quân đang nghỉ bên chiếc ghế dài, tay phải quấn băng trắng.
5. nar: Lúc 8 giờ 10, anh Quân bị điện giật nhẹ khi bật máy chiếu, ngất đi một lúc. Các cô chú cấp cứu đã khám rất kỹ: anh chỉ bị bỏng nhẹ ở tay, đã được băng lại. Anh không sao, chỉ cần nghỉ một lát.
6. vocab `electric_shock`
7. say quan: **I’m OK, children. Really. Only my hand hurts a little.** / Anh không sao đâu các em. Thật đấy. Chỉ hơi đau tay một chút thôi.
8. say quan: **But my film! It’s on at nine o’clock!** / Nhưng còn bộ phim của anh! Chín giờ là chiếu rồi!
9. say mai: **Don’t worry, Quan. Mr. Kien is calling an electrician. The film can start at ten.** / Đừng lo, Quân. Ông Kiên đang gọi thợ điện. Phim có thể bắt đầu lúc mười giờ.
10. **mcq `fm_q_happen`** (words: electric_shock)
    Q: Chuyện gì đã xảy ra với anh Quân?
    - ✔ He gets a small electric shock, but he’s OK now.
    - ✘ He’s in hospital, and he’s very ill. — *Các cô chú cấp cứu đã khám: anh chỉ bị bỏng nhẹ ở tay, đã băng lại, không phải nằm viện. Anh đang ở ngay trong sảnh.*
    - ✘ He’s watching his film in the hall. — *Phim chưa chiếu được, vì máy chiếu hỏng. Anh Quân đang nghỉ ở sảnh, tay quấn băng.*
11. say lan: **An electric shock? In an old cinema? Is it an accident, detective?** / Điện giật á? Trong một rạp chiếu phim cũ? Có phải tai nạn không, thám tử?
12. say me: **I don’t know. Let’s find out. Quan, can I ask you some questions?** / Tớ chưa biết. Mình cùng tìm hiểu nhé. Anh Quân, em hỏi anh mấy câu được không ạ?
13. flag `fm_intro`

---

## 6. Các thứ trong thế giới và các nhịp (beat)

Ký hiệu: **say** người: EN / VI · **nar** lời dẫn · **vocab** · **lesson** · **stmt** lời khai · **clue** manh mối · **doc** tài liệu · **flag**.

### 6.1. `fm_lobby` — Sảnh rạp

#### `fm_quan` — npc `quan`, nhãn “Anh Quân” (9.6, 6.9)
**Beat `fm_quan_talk`** — when `['ch=1']`
1. say quan: **I’m Quan. I’m the technician here. I look after the projector and the lights.** / Anh là Quân. Anh là kỹ thuật viên ở đây. Anh trông coi máy chiếu và đèn.
2. vocab `technician`, `projector`
3. say quan: **And this film is my film! I make it in my free time. It’s about the old streets of Hai Duong.** / Mà bộ phim này là phim của anh đấy! Anh làm nó trong thời gian rảnh. Nó kể về những con phố cũ của Hải Dương.
4. say quan: **In the film, Grandma Hanh, Mr. Tu and Mrs. Nam talk about their old shops. They don’t want a shopping centre on their street.** / Trong phim, bà Hạnh, bác Tư và bà Năm kể về những cửa hàng cũ của họ. Họ không muốn có trung tâm thương mại trên phố của mình.
5. lesson `wh`
6. **order `fm_ask_when`** — Hỏi anh Quân: “Thứ Sáu anh kiểm tra máy chiếu lúc mấy giờ ạ?” → **What time do you check the projector on Friday?** (also: *On Friday, what time do you check the projector?*; extra: `where`; words: projector)
7. say quan: **On Friday, at six o’clock in the evening, I check everything. The projector is OK, and the cable is OK. I clean the floor too. Then I lock the room.** / Thứ Sáu, lúc sáu giờ tối, anh kiểm tra mọi thứ. Máy chiếu ổn, dây điện cũng ổn. Anh còn quét sạch sàn nữa. Rồi anh khoá phòng lại.
8. stmt `quan_check`
9. **mcq nghe `fm_quan_time`** — listen: *On Friday, at six o’clock in the evening, the projector is OK, and the cable is OK.* (speaker quan; words: projector, cable)
   Q: Nghe anh Quân kể. Lúc 6 giờ tối thứ Sáu, máy chiếu và dây điện thế nào?
   - ✔ Cả hai vẫn tốt.
   - ✘ Dây điện đã bị hỏng rồi. — *Anh Quân nói “the cable is OK”: dây điện vẫn tốt. Vậy dây bị hỏng SAU 6 giờ tối thứ Sáu.*
   - ✘ Anh Quân không kiểm tra hôm thứ Sáu. — *Anh nói “at six o’clock in the evening, I check everything”: lúc sáu giờ tối anh kiểm tra mọi thứ.*
10. say quan: **The key of the projection room hangs on a hook next to the snack bar. Everybody here knows that.** / Chìa khoá phòng máy chiếu treo trên cái móc cạnh quầy đồ ăn vặt. Ở đây ai cũng biết.
11. say quan: **The cinema is closed on Friday evening. We open on Saturday and Sunday only.** / Tối thứ Sáu rạp đóng cửa. Rạp chỉ mở thứ Bảy và Chủ nhật thôi.
12. say quan: **This morning, at ten past eight, I turn on the projector, and I touch the cable… Zap!** / Sáng nay, 8 giờ 10, anh bật máy chiếu, rồi chạm vào sợi dây… Xẹt!
13. say quan: **Mr. Kien says mice love old cables. Go and look, detective. The projection room is upstairs.** / Ông Kiên bảo chuột thích gặm dây điện cũ. Em lên xem đi, thám tử. Phòng máy chiếu ở trên lầu.

idle: say quan: **My hand is OK. I only want to see my film on the big screen!** / Tay anh ổn rồi. Anh chỉ mong được xem phim của mình trên màn ảnh lớn!

#### `fm_tram` — npc `tram`, nhãn “Cô Trâm bán bỏng ngô” (4.6, 2.4)
**Beat `fm_tram_talk`** — when `['ch=1', 'beat:fm_cable_look']`
1. nar: Cô Trâm đứng sau quầy đồ ăn vặt, tay xúc bỏng ngô vào túi giấy. Cạnh quầy là cái móc nhỏ treo chìa khoá phòng máy chiếu.
2. say tram: **Hello! I’m Tram. I sell popcorn, drinks and cakes here, every Saturday and Sunday.** / Chào cháu! Cô là Trâm. Cô bán bỏng ngô, nước uống và bánh ở đây, thứ Bảy, Chủ nhật nào cũng bán.
3. say tram: **That film? I don’t like it. A shopping centre is good for this street: big shops, bright lights, many people!** / Cái phim ấy à? Cô không thích. Trung tâm thương mại thì tốt cho phố này chứ: cửa hàng to, đèn sáng, đông người!
4. say tram: **In a shopping centre, I can have a big café. Here, I only have a small snack bar.** / Ở trung tâm thương mại, cô có thể mở một quán cà phê to. Ở đây cô chỉ có một quầy đồ ăn vặt bé tí.
5. say me: **Ms. Tram, where are you at eight o’clock on Friday evening?** / Cô Trâm, lúc tám giờ tối thứ Sáu cô ở đâu ạ?
6. say tram: **At eight? I’m at Grandma Hanh’s house, on Bach Dang Street. I’m buying sixty small cakes for you children. And we’re watching Happy Kitchen on TV together.** / Lúc tám giờ à? Cô ở nhà bà Hạnh, trên phố Bạch Đằng. Cô mua sáu mươi cái bánh nhỏ cho các cháu đấy. Cô với bà còn cùng xem chương trình Bếp Vui trên TV.
7. stmt `tram_bakery`
8. **mcq `fm_q_tram`** (words: programme)
   Q: Where is Ms. Tram at eight o’clock on Friday evening?
   - ✔ At Grandma Hanh’s house, on Bach Dang Street.
   - ✘ At the snack bar in the cinema. — *Tối thứ Sáu rạp đóng cửa. Cô Trâm nói “I’m at Grandma Hanh’s house”: cô ở nhà bà Hạnh.*
   - ✘ At the TV studio. — *Người lên TV tối thứ Sáu là ông Kiên. Cô Trâm chỉ XEM TV (Happy Kitchen) ở nhà bà Hạnh.*
9. say tram: **Happy Kitchen is my favourite programme. The chef makes spring rolls. Very tasty!** / Bếp Vui là chương trình cô thích nhất. Đầu bếp làm nem rán. Ngon lắm!

idle: say tram: **Popcorn? Ten thousand dong. Small cakes from Grandma Hanh: five thousand dong.** / Bỏng ngô à? Mười nghìn đồng. Bánh nhỏ của bà Hạnh: năm nghìn đồng.

#### `fm_coat` — prop `film_coat`, nhãn “Áo mưa vàng trên móc” (6.8, 0.7, 0.8 × 0.9)
**Beat `fm_coat_look`** — when `['ch=1', 'beat:fm_tram_talk', 'stmt:tuyet_eight']`
1. nar: Một chiếc áo mưa dài màu vàng tươi treo trên móc, cạnh quầy. Gấu áo còn nhỏ nước tong tong.
2. say phong: **A long raincoat! And it’s wet! Ms. Tram, is this your raincoat?** / Một cái áo mưa dài! Mà còn ướt nữa! Cô Trâm, đây có phải áo mưa của cô không?
3. say tram: **Yes, it’s mine. It’s raining this morning too, Phong! Look out of the door.** / Ừ, của cô. Sáng nay trời cũng mưa mà, Phong! Nhìn ra cửa kìa.
4. nar: Đúng là sáng nay trời vẫn mưa lâm râm; ai đi ngoài đường cũng ướt áo. Bạn nhớ lại lời bà Tuyết: người ở cửa sau mặc áo mưa dài **màu tối**.
5. **fill `fm_fill_but`** — `Ms. Tram’s raincoat is long, ___ it isn’t dark: it’s yellow.` · đáp án `but` · lựa chọn but / so / because (words: raincoat)
   why: *“but” (nhưng) nối hai ý trái ngược nhau: áo dài GIỐNG áo người ở cửa sau, NHƯNG màu vàng chứ không tối. “so” đứng trước kết quả, “because” đứng trước lý do: áo dài đâu phải là lý do hay kết quả của màu áo.*
6. say phong: **Yellow… OK. A yellow raincoat isn’t a dark raincoat.** / Màu vàng… Thôi được. Áo mưa vàng thì không phải áo mưa màu tối.

idle: nar: Chiếc áo mưa vàng của cô Trâm treo trên móc, vẫn còn ướt.

#### `fm_tv` — prop `film_tv`, nhãn “TV trên tường” (2.6, 0.7, 1.4 × 0.8)
**Beat `fm_tv_look`** — when `['ch=1', 'beat:fm_quan_talk']`
1. nar: Chiếc TV nhỏ trên tường sau quầy đang chiếu phim hoạt hình về một chú rô-bốt. Góc màn hình có chữ KIDS TV.
2. say phong: **Cartoons! My favourite programme is Robot Max. It’s on Kids TV at seven o’clock every evening.** / Phim hoạt hình! Chương trình tớ thích nhất là Robot Max. Nó chiếu trên kênh Kids TV lúc bảy giờ mỗi tối.
3. vocab `programme`, `channel`, `cartoon`
4. say me: **How often do you watch it, Phong?** / Cậu xem nó bao lâu một lần, Phong?
5. say phong: **Every day! I never miss it. A good detective needs a good programme!** / Ngày nào cũng xem! Tớ không bao giờ bỏ tập nào. Thám tử giỏi thì cần một chương trình hay!
6. lesson `tvtalk`

idle: nar: TV nhỏ trên tường đang chiếu phim hoạt hình. Góc màn hình có chữ KIDS TV.

#### `fm_phong` — npc `phong`, nhãn “Phong” (16.0, 3.8)
**Beat `fm_phong_kien`** — when `['ch=1', 'stmt:kien_tv']`
1. say phong: **Detective, I know the answer! Mr. Kien wants to sell the cinema. He has all the keys. And he says to Quan: “Don’t show the film!” It’s him!** / Thám tử, tớ biết đáp án rồi! Ông Kiên muốn bán rạp. Ông ấy có đủ mọi chìa khoá. Mà ông ấy còn bảo anh Quân: “Đừng chiếu phim!” Chính là ông ấy!
2. say me: **But Phong, at eight o’clock Mr. Kien is on TV. Live.** / Nhưng Phong ơi, lúc tám giờ ông Kiên đang ở trên TV. Trực tiếp hẳn hoi.
3. say phong: **On TV? Hmm… Wait! Maybe it isn’t live. Some programmes are on tape. Then Mr. Kien can be here at eight!** / Trên TV á? Hừm… Khoan đã! Có khi nó không phát trực tiếp. Có những chương trình được ghi hình từ trước mà. Thế thì lúc tám giờ ông Kiên vẫn có thể ở đây!
4. nar: Phong nói có lý đấy. Chương trình phát trực tiếp (live) thì người trên TV đang ở trường quay đúng lúc ấy. Còn chương trình ghi hình từ trước thì người đó có thể đang ở bất cứ đâu. Phải tìm cách kiểm tra.
5. **write `fm_w_kien`** — Ghi vào sổ tay lời ông Kiên. Viết câu: “Lúc tám giờ, ông Kiên đang ở trên TV.” (words: live)
   model: **At eight o’clock, Mr. Kien is on TV.**
   accepted:
   - `{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Mr. Kien|Kien|he} is on {TV|television}{| on Xu Dong TV| live}.`
   - `{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Mr. Kien|Kien}’s on {TV|television}{| on Xu Dong TV| live}.`
   - `{Mr. Kien|Kien|He} is on {TV|television} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.`
   - `{Mr. Kien|Kien}’s on {TV|television} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.`
6. say phong: **A fast detective asks fast questions. Who can tell us: live or not live?** / Thám tử nhanh thì phải hỏi nhanh. Ai cho mình biết được đây: trực tiếp hay không trực tiếp?

**Beat `fm_phong_fit`** — when `['ch>=2', 'beat:fm_khang_talk']`
1. say phong: **Detective, wait! Look at Khang’s newspaper: Xu Dong News, Thursday. And there isn’t a page seven!** / Thám tử, khoan đã! Nhìn tờ báo của Khang kìa: Xu Dong News, thứ Năm. Mà không có trang bảy!
2. say phong: **And the wet page under the projector: Xu Dong News, Thursday, page seven!** / Còn tờ giấy ướt dưới gầm máy chiếu: Xu Dong News, thứ Năm, trang bảy!
3. nar: Nhanh như cắt, Phong lấy trang báo ướt trong sổ tay của bạn, áp vào mép rách trên tờ báo Khang đang cầm. Khang chưa kịp giật lại. Hai mép giấy rách khớp khít như hai mảnh ghép.
4. **mcq ảnh `fm_q_fit`** — art: `fm_fit` (không có words: từ *schedule* chỉ được dạy ở chương 2)
   Q: Nhìn hai mép giấy rách. Câu nào đúng?
   - ✔ The wet page comes from Khang’s newspaper.
   - ✘ The wet page comes from Mr. Kien’s newspaper. — *Ông Kiên nói ông không bao giờ đọc trang TV. Và mép rách của trang báo ướt khớp khít với tờ báo Khang đang cầm.*
   - ✘ The two papers are from different days. — *Cả hai đều ghi THURSDAY (thứ Năm), cùng tờ Xu Dong News. Trang 7 bị xé ra từ chính tờ báo của Khang.*
5. clue `fm_paper`
6. say khang: **So? Many people buy that newspaper. It’s a page. It’s nothing!** / Thì sao? Bao nhiêu người mua tờ báo đó. Một trang giấy thôi mà. Chẳng là gì cả!
7. say phong: **It’s from your newspaper! It’s… OK. A page isn’t enough. This time I want real proof, detective.** / Nó là của tờ báo của anh! Nó… Thôi được. Một trang giấy thì chưa đủ. Lần này tớ muốn có bằng chứng thật sự, thám tử ạ.
8. flag `fm_fit`

idle: say phong: **Fast ideas are fun. But proof is better. Don’t tell anybody, OK?** / Ý tưởng nhanh thì vui thật. Nhưng bằng chứng thì tốt hơn. Đừng kể với ai nhé!

#### `fm_poster` — prop `film_poster`, nhãn “Áp phích phim” (14.0, 1.4, 1.4 × 0.8)
idle: nar: Tấm áp phích lớn: “OUR OLD STREETS — a film by Quan”. Trong ảnh là một con phố cũ, có tiệm bánh mái hiên đỏ trắng của nhà Lan.

#### `fm_khang` — npc `khang`, nhãn “Khang (mũ đen)” (12.4, 2.8), thing when `['ch>=2']`
**Beat `fm_khang_talk`** — when `['ch>=2']`
1. nar: Khang đứng cạnh tấm áp phích phim, hai tay đút túi áo khoác tối màu, mũ lưỡi trai đen kéo thấp. Dưới nách hắn kẹp một tờ báo cuộn tròn. Hắn nhìn tấm áp phích, nhếch mép cười.
2. say khang: **You again, little detective? I’m here for a meeting with Mr. Kien. Business.** / Lại là nhóc thám tử à? Tôi đến đây họp với ông Kiên. Chuyện làm ăn.
3. **order `fm_ask_khang`** — Hỏi Khang: “Lúc tám giờ tối thứ Sáu anh ở đâu?” → **Where are you at eight o’clock on Friday evening?** (also: *At eight o’clock on Friday evening, where are you?* · *On Friday evening, where are you at eight o’clock?*; extra: `when`)
4. say khang: **On Friday evening? At home, of course. It’s raining, and I never go out in the rain.** / Tối thứ Sáu à? Ở nhà chứ sao. Trời mưa, mà tôi chẳng bao giờ ra ngoài lúc mưa.
5. say khang: **At eight o’clock I’m watching the football on Sport TV. It’s live! Hai Duong and Nam Dinh. Tien, number nine, scores two goals. What a match!** / Lúc tám giờ tôi đang xem bóng đá trên kênh Sport TV. Trực tiếp hẳn hoi! Hải Dương gặp Nam Định. Tiến, số chín, ghi hai bàn. Trận đấu hay tuyệt!
6. vocab `score`
7. stmt `khang_tv`
8. **mcq nghe `fm_khang_listen`** — listen: *At eight o’clock I’m watching the football on Sport TV. It’s live!* (speaker khang; words: match, live, channel)
   Q: Nghe Khang kể. Lúc tám giờ, hắn nói mình đang xem gì?
   - ✔ A live football match on Sport TV.
   - ✘ A cartoon on Kids TV. — *Phim hoạt hình trên Kids TV là chương trình Phong thích. Khang nói “the football on Sport TV… It’s live!”: một trận bóng trực tiếp trên Sport TV.*
   - ✘ Mr. Kien on Xu Dong TV. — *Ông Kiên lên kênh Xu Dong TV, nhưng Khang không nhắc tới. Hắn nói hắn xem bóng đá trên Sport TV.*
9. say khang: **Look, it’s in the newspaper. Football, eight o’clock, Sport TV…** / Đây này, có ghi trong báo. Bóng đá, tám giờ, Sport TV…
10. nar: Khang mở tờ báo cuộn tròn ra, lật tìm trang TV. Đó là tờ Xu Dong News số thứ Năm. Hắn lật qua lật lại… nhưng không có trang 7. Chỉ còn một mép giấy bị xé nham nhở.
11. say khang: **Hmm. The TV page isn’t here. Never mind! I watch football every week. I know that match.** / Hừm. Trang TV không có ở đây. Kệ nó! Tuần nào tôi cũng xem bóng đá. Tôi biết trận đó mà.
12. say khang: **Now go away, kids. I’m busy.** / Giờ thì đi chỗ khác chơi đi, mấy nhóc. Tôi bận.

**Beat `fm_khang_lie`** — when `['ch>=2', 'clue:fm_schedule']`
1. say me: **Khang, tell me about the match again. What time is it on? And what channel?** / Khang, kể lại trận đấu cho em nghe xem. Nó chiếu lúc mấy giờ? Kênh nào?
2. say khang: **Again? Eight o’clock, Sport TV, live. Tien scores two goals. Easy!** / Lại nữa à? Tám giờ, Sport TV, trực tiếp. Tiến ghi hai bàn. Dễ ợt!
3. **contra `fm_contra_tv`**
   q: Một lời khai không đúng sự thật. Chọn lời khai đó và chứng cứ bác bỏ nó.
   stmts: `quan_check`, `tuyet_eight`, `kien_tv`, `tram_bakery`, `khang_tv` · evid: `fm_schedule`, `fm_cable`, `fm_wire`, `fm_page`
   stmt: `khang_tv` · ev: `fm_schedule` · words: schedule, score
   why: *Khang nói lúc tám giờ hắn xem trực tiếp trận bóng trên Sport TV, còn kể Tiến ghi hai bàn. Nhưng lịch phát sóng thật ghi: trận đấu bị hoãn vì mưa to ở Nam Định (OFF), lúc 8:00 Sport TV chiếu bơi lội. Không có trận bóng nào để xem cả! Còn lời ông Kiên thì đúng: lịch ghi Xu Dong Tonight phát trực tiếp, có ông Kiên.*
4. say khang: **Swimming? I… er… OK, OK. Maybe I’m not watching TV. Maybe I’m sleeping!** / Bơi lội á? Tôi… ờ… Thôi được, thôi được. Có thể tôi không xem TV. Có thể tôi đang ngủ!
5. nar: Khang lúng túng, mắt liếc về phía cửa bên trái, lối ra hẻm sau.
6. flag `fm_khang_lie`

idle: say khang: **Where’s Mr. Kien? I don’t have all day.** / Ông Kiên đâu rồi? Tôi không rảnh cả ngày đâu.

#### `fm_thuha` — npc `thuha`, nhãn “Chị Thu Hà” (6.8, 5.4), thing when `['ch>=2']`
**Beat `fm_thuha_talk`** — when `['ch>=2', 'stmt:khang_tv']`
1. nar: 9 giờ 15. Chị Thu Hà vừa tới, máy ảnh đeo trước ngực, tay cầm một tập giấy.
2. say thuha: **Hello, detective! I’m writing a story about Quan’s film. What’s happening here?** / Chào em, thám tử! Chị đang viết bài về bộ phim của anh Quân. Ở đây có chuyện gì thế?
3. say me: **Thu Ha, what programmes are on TV on Friday evening? The real programmes, please.** / Chị Thu Hà, tối thứ Sáu trên TV có những chương trình gì ạ? Những chương trình thật sự ấy ạ.
4. say thuha: **Easy! Every morning, the TV channels send our newspaper a list. It shows the real programmes of the evening before. Here’s Friday evening.** / Dễ thôi! Sáng nào các kênh TV cũng gửi cho toà báo của chị một danh sách. Nó ghi những chương trình đã thật sự phát tối hôm trước. Đây là tối thứ Sáu.
5. doc `fm_schedule`
6. vocab `schedule`
7. **read `fm_read_schedule`** — doc `fm_schedule` (words: schedule, channel, match)
   - `fm_rs1` What’s on Sport TV at eight o’clock?
     - ✔ swimming
     - ✘ the football match, live — *Dòng bóng đá ghi “OFF: heavy rain in Nam Dinh. No match tonight.”: trận đấu bị hoãn, tối đó không có trận nào.*
     - ✘ Robot Max — *Robot Max chiếu trên Kids TV lúc 7:00. Lúc 8:00 Sport TV chiếu bơi lội (Swimming).*
   - `fm_rs2` Why is the football off?
     - ✔ because of the heavy rain in Nam Dinh
     - ✘ because Tien is ill — *Lịch không nói gì về Tiến. Lịch ghi “OFF: heavy rain in Nam Dinh”: vì mưa to ở Nam Định.*
     - ✘ because Sport TV is closed on Friday — *Sport TV vẫn phát cả tối: tin thể thao, bơi lội… Chỉ có trận bóng là bị hoãn vì mưa.*
   - `fm_rs3` Who is on Xu Dong Tonight from 8:00 to 8:30?
     - ✔ Mr. Kien, live
     - ✘ Ms. Tram — *Cô Trâm xem Happy Kitchen ở nhà bà Hạnh. Khách mời của Xu Dong Tonight là ông Kiên (Guest: Mr. Kien).*
     - ✘ Khang — *Không có tên Khang trên TV. Lịch ghi: Guest: Mr. Kien, Sao Mai Cinema.*
8. clue `fm_schedule`
9. say thuha: **And Mr. Kien? On Friday evening, I’m watching Xu Dong Tonight at the office. He’s in the studio from eight to half past eight, and people phone in with questions. He has a red tie!** / Còn ông Kiên à? Tối thứ Sáu, chị xem Xu Dong Tonight ở toà báo. Ông ấy ở trường quay từ tám giờ đến tám rưỡi, khán giả còn gọi điện vào hỏi nữa. Ông ấy đeo cà vạt đỏ!
10. say phong: **Live! Really live. OK, it isn’t Mr. Kien. I’m wrong again!** / Trực tiếp! Trực tiếp thật. Thôi được, không phải ông Kiên. Tớ lại đoán sai rồi!

idle: say thuha: **I love documentaries. And Quan’s film is about our street!** / Chị mê phim tài liệu lắm. Mà phim của anh Quân lại kể về phố của chúng mình!

### 6.2. `fm_booth` — Phòng máy chiếu

#### `fm_cable` — prop `film_cable`, nhãn “Dây điện máy chiếu” (11.4, 3.0, 1.8 × 0.5)
**Beat `fm_cable_look`** — when `['ch=1', 'beat:fm_quan_talk']`
1. nar: Sợi dây điện đen chạy từ máy chiếu ra ổ cắm trên sàn. Ông Kiên đã gạt cầu dao xuống, nên bây giờ không còn điện. Ở giữa sợi dây, lớp vỏ nhựa mất một đoạn ngắn, lộ ra lõi đồng sáng loáng.
2. vocab `cable`
3. say kien: **Don’t touch it, children! … It’s OK, the power is off now. Mice, I think. This cinema is very old, and there are many mice.** / Đừng chạm vào, các cháu! … Không sao, giờ tắt điện rồi. Chuột đấy, tôi nghĩ thế. Rạp này cũ lắm, có nhiều chuột.
4. nar: Bạn nhìn thật kỹ. Hai đầu vết cắt thẳng tắp, gọn gàng, như cắt bằng kéo. Không có vết răng nhỏ nào, quanh đó cũng không có vụn nhựa.
5. **mcq ảnh `fm_q_cut`** — art: `fm_cable` (words: cable, on_purpose)
   Q: Nhìn kỹ vết cắt trên dây điện. Câu nào đúng?
   - ✔ The cut is straight and clean, so someone cuts it on purpose.
   - ✘ There are small teeth marks, so mice eat it. — *Chuột gặm thì vết cắt nham nhở, có nhiều vết răng nhỏ. Ở đây vết cắt thẳng tắp, gọn gàng: có người cố ý cắt.*
   - ✘ The cable is very old, so it breaks. — *Lúc 6 giờ tối thứ Sáu anh Quân kiểm tra, dây vẫn tốt. Dây cũ tự hỏng cũng không có vết cắt thẳng như vậy.*
6. vocab `on_purpose`
7. clue `fm_cable`
8. say me: **Mr. Kien, it isn’t mice. Someone cuts the cable on purpose, after six o’clock on Friday.** / Ông Kiên ơi, không phải chuột đâu ạ. Có người cố ý cắt dây, sau sáu giờ tối thứ Sáu.
9. say kien: **On purpose? In my cinema? But why?** / Cố ý ư? Trong rạp của tôi? Nhưng tại sao?
10. **write `fm_w_purpose`** — Ghi vào sổ tay. Viết câu: “Có người cố ý cắt dây điện.” (words: cable, on_purpose)
    model: **Someone cuts the cable on purpose.**
    accepted:
    - `{Someone|Somebody|A person} cuts the {projector |electric |}cable on purpose{| on Friday| on Friday evening| after six o’clock}.`
    - `{Someone|Somebody|A person} cuts {it|the {projector |}cable} on purpose.`
    - `On purpose, {someone|somebody} cuts the {projector |}cable.`
11. say kien: **Children, remember: never touch a broken cable. Tell an adult!** / Các cháu nhớ nhé: không bao giờ được chạm vào dây điện hỏng. Phải báo người lớn!

idle: nar: Sợi dây điện bị cắt. Cầu dao đã tắt, nhưng bạn vẫn không chạm vào nó.

#### `fm_page` — prop `film_page`, nhãn “Tờ giấy dưới gầm bàn” (9.0, 3.0, 0.7 × 0.4) — thing có `when: ['beat:fm_quan_talk']`: chỉ hiện sau khi hỏi anh Quân, để phim mở đầu (vẽ các thing đang hiện của phòng) không vẽ sẵn tờ giấy trước lúc nó rơi
**Beat `fm_page_look`** — when `['ch=1', 'beat:fm_cable_look']`
1. nar: Sát gầm bàn máy chiếu có một tờ giấy báo nhàu nhĩ, loang lổ vết nước như từng bị ướt mưa, một mép bị xé rách. Bạn trải nó ra: đó là trang TV, trang 7 của tờ Xu Dong News số thứ Năm. Có người lấy bút khoanh tròn một dòng.
2. doc `fm_guide`
3. vocab `match`, `live`
4. **read `fm_read_guide`** — doc `fm_guide` (words: match, channel, live)
   - `fm_rg1` What channel is the football on?
     - ✔ Sport TV
     - ✘ Kids TV — *Kids TV chiếu phim hoạt hình Robot Max lúc 7:00. Bóng đá ở kênh Sport TV.*
     - ✘ Channel 1 — *Channel 1 chiếu chương trình nấu ăn Happy Kitchen. Bóng đá ở kênh Sport TV.*
   - `fm_rg2` What time does the match start?
     - ✔ at eight o’clock
     - ✘ at seven o’clock — *7:00 là giờ của Robot Max trên Kids TV. Trận bóng ghi 8:00 p.m.*
     - ✘ at half past seven — *7:30 là giờ của Happy Kitchen. Trận bóng bắt đầu lúc 8:00.*
   - `fm_rg3` Who is the star of the match, in the newspaper?
     - ✔ Tien, Hai Duong’s number 9
     - ✘ Mr. Kien — *Ông Kiên là khách mời của chương trình Xu Dong Tonight, không phải cầu thủ.*
     - ✘ Robot Max — *Robot Max là chú rô-bốt trong phim hoạt hình. Báo ghi: “Watch Tien, Hai Duong’s number 9!”*
5. clue `fm_page`
6. say kien: **That paper isn’t mine. I never read the TV page. I’m always too busy.** / Tờ báo đó không phải của tôi. Tôi chẳng bao giờ đọc trang TV. Lúc nào tôi cũng bận quá.
7. nar: Phòng máy chiếu khô ráo, mái không dột. Vậy mà tờ giấy lại từng bị ướt. Anh Quân nói 6 giờ tối thứ Sáu anh đã quét sạch sàn, vậy tờ giấy rơi xuống đây sau giờ đó. Có ai đó đã mang nó từ ngoài trời mưa vào đây?

idle: nar: Chỗ gầm bàn máy chiếu, nơi bạn tìm thấy trang báo ướt.

#### `fm_check` — prop `film_checklist`, nhãn “Bảng kiểm tra máy chiếu” (13.4, 0.7, 1.0 × 0.8)
**Beat `fm_check_look`** — when `['ch=1', 'beat:fm_cable_look']`
1. nar: Một tấm bìa kẹp giấy treo trên tường: bảng kiểm tra máy chiếu của anh Quân, nét chữ nắn nót.
2. doc `fm_check`
3. **read `fm_read_check`** — doc `fm_check` (words: projector, cable)
   - `fm_rc1` How often does Quan check the projector?
     - ✔ twice a week: every Friday evening and every Saturday morning
     - ✘ every day — *Rạp chỉ mở thứ Bảy và Chủ nhật. Bảng ghi: “every Friday at 6 p.m. and every Saturday at 8 a.m.”: hai lần một tuần.*
     - ✘ never — *Anh Quân kiểm tra rất đều: thứ Sáu lúc 6 giờ tối và thứ Bảy lúc 8 giờ sáng.*
   - `fm_rc2` What time is the Friday check?
     - ✔ at six o’clock in the evening
     - ✘ at eight o’clock in the morning — *8:00 sáng là giờ kiểm tra hôm thứ Bảy, và dòng ấy còn để trống: anh Quân bị điện giật trước khi ghi.*
     - ✘ at eight o’clock in the evening — *Bảng ghi Friday, 6:00 p.m.: sáu giờ tối.*
   - `fm_rc3` So when does someone cut the cable?
     - ✔ after 6 p.m. on Friday
     - ✘ before 6 p.m. on Friday — *Lúc 6 giờ tối thứ Sáu, bảng ghi “Cable: OK”. Dây bị cắt SAU giờ đó.*
     - ✘ on Thursday — *Thứ Sáu lúc 6 giờ dây còn tốt, nên không thể bị cắt từ thứ Năm.*

idle: nar: Bảng kiểm tra máy chiếu. Dòng thứ Sáu, 6 giờ tối: “OK — OK — Quan”. Dòng thứ Bảy còn để trống.

#### `fm_projector` — prop `film_projector`, nhãn “Máy chiếu” (9.0, 2.6, 2.4 × 1.2)
idle: nar: Chiếc máy chiếu cũ to sừng sững, hai cuộn phim tròn như hai cái bánh xe. Ống kính chĩa qua ô cửa sổ nhỏ xuống phòng chiếu.

#### `fm_kien` — npc `kien`, nhãn “Ông Kiên, chủ rạp” (14.6, 3.8)
**Beat `fm_kien_talk`** — when `['ch=1', 'beat:fm_cable_look']`
1. nar: Ông Kiên đi đi lại lại, tay mân mê chùm chìa khoá to, mặt nhăn nhó.
2. say kien: **I’m Kien. This is my cinema. It’s sixty years old, and I love it. But it’s very quiet now, and I don’t have much money.** / Tôi là Kiên. Đây là rạp của tôi. Nó sáu mươi năm tuổi rồi, và tôi yêu nó. Nhưng bây giờ rạp vắng lắm, tôi lại không có nhiều tiền.
3. say kien: **A man from Quach Phat Company comes here every Friday at five. He wants to buy my cinema. He looks at everything: the hall, this room, the key hook…** / Có một người của Công ty Quách Phát đến đây lúc năm giờ chiều thứ Sáu hằng tuần. Anh ta muốn mua rạp của tôi. Anh ta xem xét mọi thứ: phòng chiếu, phòng này, cả cái móc chìa khoá…
4. say kien: **Honestly, I’m afraid of Quan’s film. The company is angry about it. So I say to Quan: “Don’t show it!”** / Thật lòng thì tôi sợ bộ phim của Quân. Công ty đang tức giận vì nó. Nên tôi bảo Quân: “Đừng chiếu nó!”
5. say me: **Mr. Kien, where are you at eight o’clock on Friday evening?** / Ông Kiên, lúc tám giờ tối thứ Sáu ông ở đâu ạ?
6. say kien: **At eight? I’m on TV! I’m on Xu Dong Tonight, on Xu Dong TV. It’s a live programme, from eight to half past eight. I talk about old cinemas.** / Lúc tám giờ à? Tôi đang ở trên TV! Tôi lên chương trình Xu Dong Tonight của kênh Xu Dong TV. Đó là chương trình trực tiếp, từ tám giờ đến tám rưỡi. Tôi nói về những rạp chiếu phim cũ.
7. vocab `news`
8. stmt `kien_tv`
9. **mcq nghe `fm_kien_live`** — listen: *I’m on Xu Dong Tonight. It’s a live programme, from eight to half past eight.* (speaker kien; words: live, programme)
   Q: Nghe ông Kiên. Ông lên TV lúc nào?
   - ✔ Từ 8 giờ đến 8 giờ 30 tối thứ Sáu, phát trực tiếp.
   - ✘ Lúc 6 giờ tối thứ Sáu. — *6 giờ là lúc anh Quân kiểm tra máy chiếu. Ông Kiên nói “from eight to half past eight”: từ tám giờ đến tám rưỡi.*
   - ✘ Lúc 9 giờ sáng thứ Bảy. — *9 giờ sáng thứ Bảy là giờ chiếu phim của anh Quân. Ông Kiên lên TV tối thứ Sáu, từ 8:00 đến 8:30.*
10. say kien: **Xu Dong Tonight is a news programme. Every evening, it tells people the news of our city.** / Xu Dong Tonight là một chương trình thời sự. Tối nào nó cũng đưa tin tức của thành phố mình.

**Beat `fm_kien_khang`** — when `['ch>=2', 'beat:fm_khang_talk']` *(không bắt buộc)*
1. say kien: **Khang is the man from Quach Phat. On Friday at five, he sees the poster of Quan’s film, and he’s very angry.** / Khang chính là người của Quách Phát. Năm giờ chiều thứ Sáu, anh ta nhìn thấy tấm áp phích phim của Quân, rồi tức giận lắm.
2. say kien: **He says: “Your cinema mustn’t show this film!” And he always asks: “Where’s the key of the projection room?”** / Anh ta nói: “Rạp của ông không được chiếu phim này!” Mà lần nào anh ta cũng hỏi: “Chìa khoá phòng máy chiếu ở đâu?”
3. **fill `fm_fill_because`** — `Khang is angry ___ the film says “No” to the shopping centre.` · đáp án `because` · lựa chọn because / so / but (words: documentary)
   why: *“because” (bởi vì) đứng trước LÝ DO: Khang tức giận vì bộ phim phản đối trung tâm thương mại. “so” đứng trước KẾT QUẢ, còn “but” nối hai ý trái ngược.*

idle: say kien: **The electrician is coming at a quarter to ten. Then the film can start at ten.** / Mười giờ kém mười lăm thợ điện tới. Rồi mười giờ phim có thể bắt đầu.

### 6.3. `fm_lane` — Hẻm sau rạp

#### `fm_tuyet` — npc `tuyet`, nhãn “Bà Tuyết bán nước chè” (7.4, 5.4)
**Beat `fm_tuyet_talk`** — when `['ch=1', 'beat:fm_cable_look']`
1. nar: Bà Tuyết đứng bên quán nước chè nhỏ có mái bạt xanh trong hẻm sau rạp. Trên bàn có một chiếc TV nhỏ; góc màn hình có chữ SPORT TV.
2. say tuyet: **Good morning, little detective! Yes, I’m here every evening, in the rain or in the sun. I watch TV, and I sell tea.** / Chào cháu thám tử nhỏ! Ừ, tối nào bà cũng ngồi đây, mưa cũng như nắng. Bà xem TV và bán nước chè.
3. **order `fm_ask_see`** — Hỏi bà Tuyết: “Tối thứ Sáu bà thấy ai ở cửa sau ạ?” → **Who do you see at the back door on Friday evening?** (also: *On Friday evening, who do you see at the back door?*; extra: `what`)
4. say tuyet: **At eight o’clock, it’s raining a lot. A person in a long dark raincoat comes to the back door. I can’t see the face.** / Lúc tám giờ, trời đang mưa to. Một người mặc áo mưa dài màu tối đi tới cửa sau. Bà không nhìn thấy mặt.
5. say tuyet: **The person doesn’t have a key. Something small goes into the lock… and the door opens! Then, at half past eight, the person comes out and runs away.** / Người đó không có chìa khoá. Có thứ gì nho nhỏ được đưa vào ổ khoá… thế là cửa mở! Rồi đến tám rưỡi, người đó đi ra và chạy mất.
6. stmt `tuyet_eight`
7. vocab `raincoat`
8. say me: **How do you know the time, Mrs. Tuyet?** / Sao bà biết giờ ạ, bà Tuyết?
9. say tuyet: **My TV! At eight o’clock, my programme starts: swimming. I don’t like swimming, but I’m watching it. At half past eight, the swimming ends.** / Nhờ cái TV! Đúng tám giờ, chương trình của bà bắt đầu: bơi lội. Bà chẳng thích bơi lội, nhưng bà vẫn xem. Tám rưỡi thì hết bơi lội.
10. **mcq `fm_q_tuyet_how`** (words: programme, cinema)
    Q: How does Mrs. Tuyet know the time?
    - ✔ Her TV programme starts at eight and ends at half past eight.
    - ✘ She looks at the clock of the cinema. — *Bà không nhắc gì tới đồng hồ. Bà nói “My TV!”: bà biết giờ nhờ chương trình TV, bắt đầu lúc tám giờ, hết lúc tám rưỡi.*
    - ✘ The cinema opens at eight. — *Tối thứ Sáu rạp đóng cửa. Bà biết giờ nhờ chương trình bơi lội trên TV.*

idle: say tuyet: **Some tea, little detective? It’s hot, and it’s free for you!** / Uống chén chè không cháu? Nóng hổi, bà mời cháu đấy!

#### `fm_lock` — prop `film_lock`, nhãn “Ổ khoá cửa sau” (11.4, 0.7, 0.7 × 0.7)
**Beat `fm_lock_look`** — when `['ch=1', 'stmt:tuyet_eight']`
1. nar: Ổ khoá cửa sau đầy những vết xước mới, sáng loáng. Trong lỗ khoá còn kẹt một mẩu dây thép nhỏ, bị uốn cong.
2. vocab `lock`
3. say me: **A thin wire in the lock! Someone opens the door with it.** / Một sợi dây thép nhỏ trong ổ khoá! Có người mở cửa bằng nó.
4. clue `fm_wire`
5. nar: Sợi dây thép này làm bạn nhớ tới vụ ở nhà hàng của bác Tư: ổ khoá kho hôm ấy cũng bị mở bằng một sợi dây thép nhỏ.
6. lesson `conj`
7. **fill `fm_fill_so`** — `The person doesn’t have a key, ___ he or she opens the lock with a thin wire.` · đáp án `so` · lựa chọn so / because / or (words: lock)
   why: *“so” (nên, vì vậy) đứng trước KẾT QUẢ: không có chìa khoá, NÊN phải mở bằng dây thép. “because” đứng trước lý do, còn “or” (hoặc) dùng để chọn một trong hai.*

idle: nar: Ổ khoá cửa sau, đầy vết xước mới.

#### `fm_stall` — prop `film_teastall`, nhãn “Quán nước chè” (5.0, 4.0, 3.6 × 1.4)
idle: nar: Quán nước chè của bà Tuyết: ấm chè nóng, mấy cái ghế nhựa và chiếc TV nhỏ. Góc màn hình TV có chữ SPORT TV. Tối nào bà cũng để kênh này.

#### `fm_long` — npc `long`, nhãn “Bác Long” (12.8, 2.4), thing when `['ch>=2']`
**Beat `fm_long_wire`** — when `['ch>=2']`
1. nar: Bác Long đứng cạnh cửa sau, xem xét ổ khoá và sợi dây thép rất lâu.
2. say long: **Detective, a good police officer always asks “why”. Why does the person cut the cable on Friday evening?** / Thám tử, một người công an giỏi luôn hỏi “tại sao”. Tại sao người đó lại cắt dây vào tối thứ Sáu?
3. **mcq `fm_q_friday`** (words: cinema, documentary)
   Q: Why does the person cut the cable on Friday evening?
   - ✔ Because the cinema is closed, and the film is on Saturday morning.
   - ✘ Because Quan is in the projection room on Friday evening. — *Lúc 6 giờ anh Quân kiểm tra máy rồi khoá phòng ra về. Tối thứ Sáu rạp đóng cửa, không có ai.*
   - ✘ Because Mrs. Tuyet isn’t in the lane on Friday evening. — *Bà Tuyết tối nào cũng ngồi bán chè ở hẻm sau, mưa cũng như nắng; chính bà nhìn thấy người mặc áo mưa. Kẻ gian chọn tối thứ Sáu vì rạp đóng cửa, không có ai, mà sáng hôm sau phim sẽ chiếu.*
4. say long: **Good. And this person knows the cinema well: the back door, the key hook, the projection room…** / Tốt. Mà người này biết rõ rạp lắm: cửa sau, cái móc chìa khoá, phòng máy chiếu…
5. say long: **When everything is clear, call everybody to the lobby. I can stay here, next to the back door.** / Khi mọi chuyện đã rõ, cháu gọi mọi người ra sảnh nhé. Bác sẽ đứng ở đây, cạnh cửa sau.

**Beat `fm_long_time`** — when `['ch>=2', 'flag:fm_khang_lie', 'clue:fm_receipt', 'clue:fm_paper', 'beat:fm_long_wire']`
1. say long: **A good police officer puts the times in order. Let’s do it together, detective.** / Người công an giỏi phải xếp các việc theo đúng giờ. Mình cùng làm nhé, thám tử.
2. **timeline `fm_time`**
   - `Friday 6:00 p.m.` — Quan checks the projector. The cable is OK.
   - `Friday 7:45 p.m.` — Ms. Tram arrives at Grandma Hanh’s house.
   - `Friday 8:00 p.m.` — Mr. Kien is on Xu Dong TV, live. A person in a dark raincoat opens the back door with a wire.
   - `Friday 8:30 p.m.` — The person in the raincoat runs away.
   - `Friday 8:35 p.m.` — Ms. Tram pays for sixty small cakes.
   - `Saturday 8:10 a.m.` — Quan touches the cable and gets an electric shock.
   *(Sổ tay có giờ cho cả sáu: lời anh Quân 6:00; giấy ghi tiền của bà Hạnh 7:45 và 8:35; lịch phát sóng và lời bà Tuyết 8:00, 8:30; phần mở đầu 8:10.)*
3. say long: **Now everything is clear. Call everybody to the lobby, detective.** / Giờ thì mọi chuyện đã rõ. Cháu gọi mọi người ra sảnh đi, thám tử.
4. flag `fm_timeline`

idle: say long: **I’m a retired police officer. But today, I’m a police officer again!** / Bác là công an đã nghỉ hưu. Nhưng hôm nay, bác lại làm công an một lần nữa!

### 6.4. `fm_hall` — Phòng chiếu phim

#### `fm_seat` — prop `film_crane`, nhãn “Con hạc trên ghế cuối hàng đầu” (16.0, 2.4, 0.8 × 0.82), when `['!clue:fm_crane']`
**Beat `fm_seat_look`** — when `['ch=1']`
1. nar: Ở hàng ghế đầu, trên chiếc ghế cuối dãy bên phải, có một con hạc gấp bằng giấy trắng. Trên cánh hạc là mấy chữ in hoa viết bằng mực xanh.
2. say me: **Another paper crane! There are three words on it: BACH DANG STREET.** / Lại một con hạc giấy! Trên đó có ba chữ: BACH DANG STREET.
3. say lan: **SAVE… THE… OLD… SHOPS… ON… BACH DANG STREET! Save the old shops on Bach Dang Street! That’s my street. That’s our bakery!** / SAVE… THE… OLD… SHOPS… ON… BACH DANG STREET! Hãy cứu những cửa hàng cũ trên phố Bạch Đằng! Là phố nhà tớ. Là tiệm bánh nhà tớ!
4. **mcq `fm_q_crane`** (words: cinema)
   Q: Where is the paper crane?
   - ✔ It’s on a seat in the front row.
   - ✘ It’s under the big screen. — *Dưới màn ảnh không có gì. Con hạc nằm trên chiếc ghế cuối hàng đầu bên phải: on a seat in the front row.*
   - ✘ It’s on the projector. — *Máy chiếu ở trên lầu, trong phòng máy chiếu. Con hạc nằm trên một chiếc ghế ở hàng đầu.*
5. clue `fm_crane`
6. say mai: **A crane? At half past eight, I’m the first person in this hall, and the front row is empty. I’m sure.** / Một con hạc ư? Lúc tám rưỡi, cô là người đầu tiên vào phòng này, và hàng ghế đầu còn trống trơn. Cô chắc chắn.
7. nar: Bây giờ là 8 giờ 45. Con hạc xuất hiện trong mười lăm phút vừa rồi, khi lớp 6A và 6B đã vào phòng chiếu: Lan, Nam, Minh, Vy và các bạn… Bạn cẩn thận kẹp con hạc vào sổ tay. Sáu con hạc, sáu mảnh ghép: câu đã đủ.

idle: nar: Một con hạc giấy trắng trên lưng chiếc ghế nhung đỏ cuối hàng đầu.

#### `fm_lan` — npc `lan`, nhãn “Lan” (17.6, 3.2)
**Beat `fm_lan_tram`** — when `['ch>=2']`
1. say me: **Lan, where is Ms. Tram on Friday evening? Is she at your house?** / Lan, tối thứ Sáu cô Trâm ở đâu? Cô ấy có ở nhà cậu không?
2. say lan: **Ms. Tram? Yes, she’s at my house! She comes at a quarter to eight, and she goes home at twenty-five to nine.** / Cô Trâm á? Đúng rồi, cô ấy ở nhà tớ! Cô đến lúc tám giờ kém mười lăm, và về lúc chín giờ kém hai mươi lăm.
3. say lan: **Grandma and Ms. Tram are watching Happy Kitchen. Grandma loves that programme. And I’m doing my homework next to them.** / Bà tớ với cô Trâm xem Bếp Vui. Bà tớ mê chương trình ấy lắm. Còn tớ ngồi làm bài tập ngay bên cạnh.
4. nar: Lan lục ba lô, lấy ra một tờ giấy nhỏ: giấy ghi tiền bà Hạnh viết cho cô Trâm. Bà dặn Lan mang theo để sáng nay đưa cô Trâm cùng hộp bánh thứ hai.
5. doc `fm_receipt`
6. clue `fm_receipt`
7. **write `fm_w_tram`** — Ghi vào sổ tay. Viết câu: “Lúc tám giờ, cô Trâm đang ở nhà Lan.” (words: alibi)
   model: **At eight o’clock, Ms. Tram is at Lan’s house.**
   accepted:
   - `{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Ms. Tram|Tram|she} is {at|in} {Lan’s|Grandma Hanh’s} {house|home}{| with Grandma Hanh}.`
   - `{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Ms. Tram|Tram}’s {at|in} {Lan’s|Grandma Hanh’s} {house|home}{| with Grandma Hanh}.`
   - `{Ms. Tram|Tram|She} is {at|in} {Lan’s|Grandma Hanh’s} {house|home} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.`
   - `{Ms. Tram|Tram}’s {at|in} {Lan’s|Grandma Hanh’s} {house|home} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.`
8. say lan: **After Tet, our bakery is still very quiet. Ms. Tram is a good customer. She buys our cakes every week.** / Sau Tết, tiệm bánh nhà tớ vẫn vắng lắm. Cô Trâm là khách quen tốt bụng. Tuần nào cô cũng mua bánh nhà tớ.

idle: say lan: **Mum and Dad still want to sell the bakery. Grandma is so sad. But today Grandma is in a film!** / Bố mẹ tớ vẫn muốn bán tiệm bánh. Bà buồn lắm. Nhưng hôm nay bà tớ được lên phim đấy!

#### `fm_minh` — npc `minh`, nhãn “Minh” (17.6, 5.6)
**Beat `fm_minh_match`** — when `['ch>=2', 'stmt:khang_tv']`
1. say me: **Minh, what do you watch on TV on Friday evening?** / Minh, tối thứ Sáu cậu xem gì trên TV?
2. say minh: **Nothing good! I always watch the football on Friday. But this Friday there isn’t a match. It’s off because of the heavy rain in Nam Dinh.** / Chẳng có gì hay! Thứ Sáu nào tớ cũng xem bóng đá. Nhưng thứ Sáu này không có trận nào. Trận đấu bị hoãn vì mưa to ở Nam Định.
3. say minh: **So I watch a cartoon with my little sister. Boring!** / Thế là tớ xem phim hoạt hình với em gái. Chán ơi là chán!
4. stmt `minh_match`
5. **mcq nghe `fm_minh_why`** — listen: *This Friday there isn’t a match. It’s off because of the heavy rain in Nam Dinh.* (speaker minh; words: match)
   Q: Why is there no match this Friday?
   - ✔ Because of the heavy rain in Nam Dinh.
   - ✘ Because Tien is ill. — *Minh không nhắc gì tới Tiến. Minh nói “because of the heavy rain in Nam Dinh”: vì mưa to ở Nam Định.*
   - ✘ Because Minh’s TV is broken. — *TV nhà Minh vẫn tốt: Minh xem phim hoạt hình với em gái. Trận đấu bị hoãn vì mưa.*
6. nar: Không có trận đấu nào? Vậy mà Khang lại kể rành rọt: tám giờ, trực tiếp, Tiến ghi hai bàn…

idle: say minh: **I love sport, and I watch football every Friday. Usually!** / Tớ mê thể thao, thứ Sáu nào tớ cũng xem bóng đá. Thường là vậy!

#### `fm_vy` — npc `vy`, nhãn “Vy” (2.4, 2.6)
**Beat `fm_vy_hello`** — không có `when` (gặp được ở cả hai chương)
1. nar: Vy đứng một mình ở lối đi bên trái, sát đầu hàng ghế đầu, lặng lẽ vuốt phẳng một tờ giấy trắng. Thấy bạn, Vy ngẩng lên nhìn màn ảnh còn trống.
2. say me: **Hi, Vy. Do you like documentaries?** / Chào Vy. Cậu có thích phim tài liệu không?
3. say vy: **Yes. I want to see the old streets… before they go.** / Có. Tớ muốn xem những con phố cũ… trước khi chúng mất đi.

idle: nar: Vy cúi đầu gấp giấy, không nói gì.

#### `fm_nam` — npc `nam`, nhãn “Nam” (2.4, 5.0)
idle: say nam: **I’m making a film too, with my camera: robots in old streets!** / Tớ cũng đang làm một bộ phim bằng máy ảnh của tớ: rô-bốt trên những con phố cũ!

#### `fm_mai` — npc `mai`, nhãn “Cô Mai” (9.8, 7.0)
idle: say mai: **The film starts at ten now, children. Please sit down and wait.** / Các em ơi, giờ mười giờ phim mới bắt đầu. Các em ngồi xuống chờ nhé.

---

## 7. Lời khai (`C.statements`)

| Mã | Ai | EN | VI |
|---|---|---|---|
| `quan_check` | quan | On Friday at 6:00 p.m., the projector is OK, and the cable is OK. I clean the floor, and then I lock the room. | Thứ Sáu lúc 6 giờ tối, máy chiếu ổn, dây điện cũng ổn. Anh quét sạch sàn rồi khoá phòng lại. |
| `tuyet_eight` | tuyet | At 8:00 p.m., a person in a long dark raincoat opens the back door with something small. At 8:30, the person runs away. | Lúc 8 giờ tối, một người mặc áo mưa dài màu tối mở cửa sau bằng một thứ nho nhỏ. 8 giờ 30, người đó chạy mất. |
| `kien_tv` | kien | At 8:00 on Friday evening, I’m on Xu Dong Tonight, a live programme on Xu Dong TV, until 8:30. | 8 giờ tối thứ Sáu, tôi lên chương trình trực tiếp Xu Dong Tonight của kênh Xu Dong TV, tới 8 giờ 30. |
| `tram_bakery` | tram | At 8:00 on Friday evening, I’m at Grandma Hanh’s house. I’m buying sixty small cakes, and we’re watching Happy Kitchen. | 8 giờ tối thứ Sáu, cô ở nhà bà Hạnh. Cô mua sáu mươi cái bánh nhỏ, và cô với bà đang xem Bếp Vui. |
| `khang_tv` | khang | At 8:00 on Friday evening, I’m at home. I’m watching the football on Sport TV, live. Tien scores two goals. | 8 giờ tối thứ Sáu, tôi ở nhà. Tôi đang xem trực tiếp bóng đá trên Sport TV. Tiến ghi hai bàn. |
| `minh_match` | minh | This Friday there isn’t a football match. It’s off because of the heavy rain in Nam Dinh. | Thứ Sáu này không có trận bóng nào. Trận đấu bị hoãn vì mưa to ở Nam Định. |

---

## 8. Manh mối (`C.clues`) — 7 cái

| Mã | en / vi | desc (EN) | descVi | where | Tìm ở |
|---|---|---|---|---|---|
| `fm_cable` | cut cable / dây điện bị cắt | The projector cable. A short piece of its cover isn’t there. The cut is straight and clean, and there aren’t any teeth marks. Someone cuts it on purpose. On Saturday at 8:10 a.m., Quan touches it. | Dây điện của máy chiếu. Lớp vỏ mất một đoạn ngắn. Vết cắt thẳng, gọn, không có vết răng nào. Có người cố ý cắt. Sáng thứ Bảy lúc 8 giờ 10, anh Quân chạm vào nó. | Projection Room | `fm_cable_look` |
| `fm_page` | wet newspaper page / trang báo ướt | A wet, torn page under the projector table: page 7 of Thursday’s Xu Dong News, the TV page. Someone circles “8:00 p.m. Sport TV: Football LIVE” in pen. | Một trang báo ướt, rách mép dưới gầm bàn máy chiếu: trang 7 tờ Xu Dong News thứ Năm, trang TV. Có người khoanh bút dòng “8 giờ tối, Sport TV: Bóng đá TRỰC TIẾP”. | Projection Room | `fm_page_look` (doc `fm_guide`) |
| `fm_wire` | thin wire in the lock / sợi dây thép trong ổ khoá | A thin wire in the lock of the back door. It isn’t straight. There are new scratches around the lock. Someone opens the door without a key. | Một sợi dây thép nhỏ, cong queo, kẹt trong ổ khoá cửa sau. Quanh ổ khoá có những vết xước mới. Có người mở cửa mà không cần chìa khoá. | Back Lane | `fm_lock_look` |
| `fm_crane` | paper crane / con hạc giấy | A white paper crane on a seat in the front row. There are words on it in blue: BACH DANG STREET. | Một con hạc giấy trắng trên một chiếc ghế ở hàng đầu. Trên đó có chữ viết bằng mực xanh: BACH DANG STREET (phố Bạch Đằng). | Cinema Hall | `fm_seat_look` |
| `fm_receipt` | Grandma Hanh’s note / giấy ghi tiền của bà Hạnh | Hanh’s Bakery, Friday: Ms. Tram comes at 7:45 p.m. and pays at 8:35 p.m. for sixty small cakes. Lan is at home with her. | Tiệm bánh nhà bà Hạnh, thứ Sáu: cô Trâm đến lúc 7 giờ 45 tối, trả tiền sáu mươi cái bánh nhỏ lúc 8 giờ 35. Lan ở nhà cùng cô. | Cinema Hall | `fm_lan_tram` (doc `fm_receipt`) |
| `fm_schedule` | the real TV schedule / lịch phát sóng thật | Friday evening, the real programmes. Sport TV, 8:00: the football match is off because of the heavy rain, so there is swimming. Xu Dong TV, 8:00–8:30: Xu Dong Tonight, live, with Mr. Kien. | Tối thứ Sáu, các chương trình đã thật sự phát. Sport TV, 8:00: trận bóng bị hoãn vì mưa to, nên chiếu bơi lội. Xu Dong TV, 8:00–8:30: Xu Dong Tonight phát trực tiếp, có ông Kiên. | Lobby | `fm_thuha_talk` (doc `fm_schedule`) |
| `fm_paper` | Khang’s newspaper / tờ báo của Khang | Khang’s newspaper: Thursday’s Xu Dong News. Page 7, the TV page, isn’t there. The wet page from the projection room fits its torn edge. | Tờ báo của Khang: Xu Dong News số thứ Năm. Không có trang 7, trang TV. Trang báo ướt trong phòng máy chiếu khớp khít với mép rách của nó. | Lobby | `fm_phong_fit` |

---

## 9. Tài liệu (`C.docs`)

**`fm_flyer`** — kind `poster`, title: OUR OLD STREETS (tờ giới thiệu phim, xem ở phần mở đầu, không có câu hỏi)
- A documentary by Quan / Phim tài liệu của Quân
- Sao Mai Cinema, Bach Dang Street / Rạp Sao Mai, phố Bạch Đằng
- Saturday, 9:00 a.m. Free for classes 6A and 6B. / Thứ Bảy, 9 giờ sáng. Miễn phí cho lớp 6A và 6B.
- In the film: Grandma Hanh, Mr. Tu and Mrs. Nam talk about their old shops. / Trong phim: bà Hạnh, bác Tư và bà Năm kể về những cửa hàng cũ của họ.
- Why must we keep our old streets? Come and see! / Vì sao chúng ta phải giữ những con phố cũ? Hãy đến xem!

**`fm_guide`** — kind `table`, title: XU DONG NEWS · THURSDAY · PAGE 7 — ON TV ON FRIDAY EVENING (trang báo ướt; báo in từ thứ Năm, nên vẫn ghi trận bóng)
head: Time · Channel · Programme

| Time | Channel | Programme |
|---|---|---|
| 7:00 p.m. | Kids TV | Robot Max (cartoon) |
| 7:30 p.m. | Channel 1 | Happy Kitchen: spring rolls |
| 8:00 p.m. | Xu Dong TV | Xu Dong Tonight (live): our old cinemas |
| 8:00 p.m. | Sport TV | ◯ Football LIVE: Hai Duong – Nam Dinh. Watch Tien, Hai Duong’s number 9! ◯ |
| 8:30 p.m. | Channel 1 | The weather |

vi: TRANG 7 BÁO XU DONG NEWS THỨ NĂM — TRÊN TV TỐI THỨ SÁU · Cột: Giờ · Kênh · Chương trình · 7:00 — Kids TV — Robot Max (phim hoạt hình) · 7:30 — Channel 1 — Bếp Vui: nem rán · 8:00 — Xu Dong TV — Xu Dong Tonight (trực tiếp): những rạp chiếu phim cũ · 8:00 — Sport TV — (được khoanh bút) Bóng đá TRỰC TIẾP: Hải Dương – Nam Định. Hãy xem Tiến, số 9 của Hải Dương! · 8:30 — Channel 1 — Dự báo thời tiết
*(Dựng: dòng Sport TV có một vòng tròn bút bi xanh quanh nó; trong bảng có thể ghi bằng ký hiệu ◯ hoặc chữ “(circled)”. Ký hiệu không phải chữ tiếng Anh, không cần nghĩa.)*

**`fm_check`** — kind `table`, title: PROJECTOR CHECK — every Friday at 6 p.m. and every Saturday at 8 a.m.
head: Day · Time · Projector · Cable · Name

| Day | Time | Projector | Cable | Name |
|---|---|---|---|---|
| Friday | 6:00 p.m. | OK | OK | Quan |
| Saturday | 8:00 a.m. | | | |

vi: KIỂM TRA MÁY CHIẾU — mỗi thứ Sáu lúc 6 giờ tối và mỗi thứ Bảy lúc 8 giờ sáng · Cột: Ngày · Giờ · Máy chiếu · Dây điện · Tên · Thứ Sáu — 6:00 tối — tốt — tốt — Quân · Thứ Bảy — 8:00 sáng — (để trống)

**`fm_receipt`** — kind `receipt`, title: HANH’S BAKERY (giấy ghi tiền viết tay của bà Hạnh)
- Friday evening / Tối thứ Sáu
- Ms. Tram comes at 7:45 p.m. / Cô Trâm đến lúc 7 giờ 45 tối
- 60 small cakes for the film: 300,000 VND / 60 cái bánh nhỏ cho buổi chiếu phim: 300.000 đồng
- Money: OK at 8:35 p.m. / Đã nhận tiền lúc 8 giờ 35 tối
- Thank you! — Hanh / Cảm ơn! — Hạnh
*(Không viết “Paid” (dạng -ed): ghi “Money: OK”.)*

**`fm_schedule`** — kind `table`, title: FRIDAY EVENING ON TV — THE REAL PROGRAMMES (from the TV channels)
head: Time · Channel · Programme

| Time | Channel | Programme |
|---|---|---|
| 7:00 – 7:30 p.m. | Kids TV | Robot Max (cartoon) |
| 7:30 – 8:30 p.m. | Channel 1 | Happy Kitchen: spring rolls |
| 8:00 – 8:30 p.m. | Xu Dong TV | Xu Dong Tonight (LIVE). Guest: Mr. Kien, Sao Mai Cinema |
| 8:00 p.m. | Sport TV | Football: Hai Duong – Nam Dinh. OFF: heavy rain in Nam Dinh. No match tonight. |
| 8:00 – 8:30 p.m. | Sport TV | Swimming: the fastest swimmers |
| 8:30 – 9:00 p.m. | Sport TV | Sport news |

vi: TỐI THỨ SÁU TRÊN TV — CÁC CHƯƠNG TRÌNH THẬT (do các kênh gửi) · Cột: Giờ · Kênh · Chương trình · 7:00–7:30 — Kids TV — Robot Max (phim hoạt hình) · 7:30–8:30 — Channel 1 — Bếp Vui: nem rán · 8:00–8:30 — Xu Dong TV — Xu Dong Tonight (TRỰC TIẾP). Khách mời: ông Kiên, rạp Sao Mai · 8:00 — Sport TV — Bóng đá: Hải Dương – Nam Định. HOÃN: mưa to ở Nam Định. Tối nay không có trận đấu. · 8:00–8:30 — Sport TV — Bơi lội: những người bơi nhanh nhất · 8:30–9:00 — Sport TV — Tin thể thao

**`fm_alibi`** — kind `table`, title: WHERE ARE THEY AT 8:00 p.m. ON FRIDAY? (trang sổ tay của thám tử, xem ở cảnh cuối chương 1, không có câu hỏi)
head: Person · Where? · Who or what says so?

| Person | Where? | Who or what says so? |
|---|---|---|
| Mr. Kien | on TV: Xu Dong Tonight, live | only Mr. Kien |
| Ms. Tram | at Grandma Hanh’s house | only Ms. Tram |
| the man from Quach Phat | ? | ? |

vi: HỌ Ở ĐÂU LÚC 8 GIỜ TỐI THỨ SÁU? · Cột: Người · Ở đâu? · Ai hoặc cái gì chứng minh? · Ông Kiên — trên TV: Xu Dong Tonight, trực tiếp — mới chỉ có lời ông Kiên · Cô Trâm — ở nhà bà Hạnh — mới chỉ có lời cô Trâm · Người của Quách Phát — ? — ?

---

## 10. Từ vựng chính (`C.vocab`) — 18 từ

| id | en | IPA | vi | ví dụ | dạy ở | dùng trong thử thách |
|---|---|---|---|---|---|---|
| `cinema` | cinema | /ˈsɪnəmə/ | rạp chiếu phim | Sao Mai Cinema is sixty years old. — Rạp Sao Mai đã sáu mươi năm tuổi. (forms: cinemas) | intro | fm_q_tuyet_how, fm_q_crane, fm_q_friday |
| `documentary` | documentary | /ˌdɒkjuˈmentri/ | phim tài liệu | Quan’s documentary is about old streets. — Phim tài liệu của anh Quân kể về những con phố cũ. (forms: documentaries) | intro | fm_q_friday, fm_fill_because |
| `electric_shock` | electric shock | /ɪˌlektrɪk ˈʃɒk/ | điện giật | Quan gets a small electric shock. — Anh Quân bị điện giật nhẹ. (forms: electric shocks) | intro | fm_q_happen |
| `technician` | technician | /tekˈnɪʃn/ | kỹ thuật viên | Quan is the technician of the cinema. — Anh Quân là kỹ thuật viên của rạp. (forms: technicians) | fm_quan_talk | (bước vocab) |
| `projector` | projector | /prəˈdʒektə/ | máy chiếu | The projector is in a small room upstairs. — Máy chiếu ở trong một căn phòng nhỏ trên lầu. (forms: projectors) | fm_quan_talk | fm_ask_when, fm_quan_time, fm_read_check |
| `cable` | cable | /ˈkeɪbl/ | dây điện, dây cáp | Never touch a broken cable. — Không bao giờ chạm vào dây điện hỏng. (forms: cables) | fm_cable_look | fm_quan_time, fm_q_cut, fm_w_purpose, fm_read_check |
| `on_purpose` | on purpose | /ɒn ˈpɜːpəs/ | cố ý | Someone cuts the cable on purpose. — Có người cố ý cắt dây điện. | fm_cable_look | fm_q_cut, fm_w_purpose |
| `match` | match | /mætʃ/ | trận đấu | The football match is on at eight. — Trận bóng đá chiếu lúc tám giờ. (forms: matches) | fm_page_look | fm_read_guide, fm_khang_listen, fm_read_schedule, fm_minh_why |
| `live` | live | /laɪv/ | trực tiếp (truyền hình) | Xu Dong Tonight is a live programme. — Xu Dong Tonight là một chương trình trực tiếp. | fm_page_look | fm_read_guide, fm_w_kien, fm_kien_live, fm_khang_listen |
| `programme` | programme | /ˈprəʊɡræm/ | chương trình (TV) | My favourite programme is Robot Max. — Chương trình tớ thích nhất là Robot Max. (forms: programmes) | fm_tv_look | fm_q_tram, fm_kien_live, fm_q_tuyet_how |
| `channel` | channel | /ˈtʃænl/ | kênh (TV) | Robot Max is on Kids TV. It’s a channel for children. — Robot Max chiếu trên Kids TV. Đó là kênh cho trẻ em. (forms: channels) | fm_tv_look | fm_read_guide, fm_khang_listen, fm_read_schedule |
| `cartoon` | cartoon | /kɑːˈtuːn/ | phim hoạt hình | Phong watches cartoons every day. — Ngày nào Phong cũng xem phim hoạt hình. (forms: cartoons) | fm_tv_look | fm_q_tv (câu hỏi nhanh) |
| `news` | news | /njuːz/ | tin tức; chương trình thời sự | Xu Dong Tonight tells people the news of our city. — Xu Dong Tonight đưa tin tức của thành phố mình. | fm_kien_talk | (bước vocab) |
| `raincoat` | raincoat | /ˈreɪnkəʊt/ | áo mưa | The person is wearing a long dark raincoat. — Người đó mặc một chiếc áo mưa dài màu tối. (forms: raincoats) | fm_tuyet_talk | fm_fill_but |
| `lock` | lock | /lɒk/ | ổ khoá; khoá (cửa) | There is a thin wire in the lock. — Có một sợi dây thép nhỏ trong ổ khoá. (forms: locks) | fm_lock_look | fm_fill_so |
| `score` | score | /skɔː/ | ghi bàn | Who scores the goals? — Ai ghi bàn? (forms: scores) | fm_khang_talk | fm_contra_tv |
| `schedule` | TV schedule | /ˌtiː ˈviː ˈʃedjuːl/ | lịch phát sóng | The TV schedule shows the real programmes. — Lịch phát sóng cho biết các chương trình thật. (forms: schedules) | fm_thuha_talk | fm_read_schedule, fm_q_fit |
| `alibi` | alibi | /ˈæləbaɪ/ | chứng cứ ngoại phạm | Ms. Tram has a good alibi. — Cô Trâm có chứng cứ ngoại phạm chắc chắn. (forms: alibis) | cuối chương 1 | fm_w_tram |

*(Hai từ chỉ có bước vocab, không có thử thách riêng: technician, news. Bài kiểm tra chỉ đòi “được dạy ở đâu đó”, bước vocab là đủ.)*

## 11. Bài học (`C.lessons`) — 3 bài

### `wh` — Câu hỏi Wh- (hiện ở `fm_quan_talk`)
- What = cái gì: What do you watch on TV? · What time = mấy giờ: What time is the match?
- When = khi nào: When does the film start? · Where = ở đâu: Where are you at eight o’clock?
- Who = ai: Who scores the goals? · Why = tại sao (trả lời bằng because): Why is the match off? — Because of the rain.
- How = như thế nào, bằng cách nào: How do you know the time? · How often = bao lâu một lần: How often do you watch football? — Every Friday.
- Câu hỏi với động từ thường: Từ để hỏi + do / does + chủ ngữ + động từ: What time **do** you check the projector? Where **does** she work? (không dùng “live” ở đây, để khỏi lẫn với từ vựng *live* = trực tiếp)
- Câu hỏi với “be”: Từ để hỏi + am / is / are + chủ ngữ: Where **are** you at eight o’clock?
Ví dụ: What time do you check the projector? — Anh kiểm tra máy chiếu lúc mấy giờ? · Where are you at eight o’clock on Friday? — Lúc tám giờ tối thứ Sáu bạn ở đâu? · Who scores two goals? — Ai ghi hai bàn? · How often do you watch football? — Bạn xem bóng đá bao lâu một lần?
**quick `fm_q_wh`** — Muốn hỏi “Bạn xem bóng đá bao lâu một lần?”, câu nào đúng?
- ✔ How often do you watch football?
- ✘ How many do you watch football? — *“How many” hỏi số lượng (bao nhiêu cái). Hỏi bao lâu một lần thì dùng “How often”.*
- ✘ What time often you watch football? — *“What time” hỏi mấy giờ, và câu thiếu “do”. Đúng là: How often do you watch football?*

### `tvtalk` — Nói về chương trình TV (hiện ở `fm_tv_look`)
- Hỏi trên TV có gì: What’s on TV tonight? / What’s on Sport TV at eight?
- Nói chương trình chiếu lúc nào, kênh nào: It’s on **at** eight o’clock **on** Sport TV. (at + giờ, on + kênh, on + thứ)
- live = phát trực tiếp (đang xảy ra đúng lúc ấy) · on tape = ghi hình sẵn.
- Một số chương trình: cartoon (phim hoạt hình), the news (thời sự), a football match (trận bóng đá), a cooking programme (chương trình nấu ăn), a documentary (phim tài liệu).
- My favourite programme is… = Chương trình tớ thích nhất là…
Ví dụ: What’s on TV tonight? — Tối nay TV có gì? · Robot Max is on Kids TV at seven o’clock. — Robot Max chiếu trên Kids TV lúc bảy giờ. · The match is live. — Trận đấu được phát trực tiếp. · My favourite programme is Happy Kitchen. — Chương trình tôi thích nhất là Bếp Vui.
**quick `fm_q_tv`** (words: cartoon, channel) — Chọn câu đúng: “Phim hoạt hình chiếu trên Kids TV lúc bảy giờ.”
- ✔ The cartoon is on Kids TV at seven o’clock.
- ✘ The cartoon is in Kids TV on seven o’clock. — *Nói “on” + kênh (on Kids TV) và “at” + giờ (at seven o’clock).*
- ✘ The cartoon is at Kids TV in seven o’clock. — *Kênh TV dùng “on”, giờ dùng “at”: on Kids TV at seven o’clock.*

### `conj` — and / but / so / because (hiện ở `fm_lock_look`)
- and = và: nối hai ý cùng chiều. It’s raining, **and** it’s dark.
- but = nhưng: nối hai ý trái ngược. The raincoat is long, **but** it’s yellow.
- so = nên, vì vậy: đứng trước KẾT QUẢ. It’s raining in Nam Dinh, **so** the match is off.
- because = bởi vì: đứng trước LÝ DO. The match is off **because** it’s raining. · because of + danh từ: because of the rain.
- Mẹo: “so” và “because” ngược chiều nhau: A, so B = B because A.
Ví dụ: The person doesn’t have a key, so he or she uses a wire. — Người đó không có chìa khoá, nên dùng dây thép. · The match is off because of the heavy rain. — Trận đấu bị hoãn vì mưa to. · Quan is OK, but his hand hurts. — Anh Quân không sao, nhưng tay anh bị đau. · Mrs. Tuyet doesn’t like swimming, but she’s watching it. — Bà Tuyết không thích bơi lội, nhưng bà vẫn xem.
**quick `fm_q_conj`** (words: match) — Chọn từ đúng: “The match is off ___ it’s raining a lot.”
- ✔ because
- ✘ so — *“so” đứng trước kết quả. Ở đây “it’s raining a lot” là LÝ DO, nên dùng “because”.*
- ✘ but — *Hai ý không trái ngược nhau: mưa to là lý do trận đấu bị hoãn. Dùng “because”.*

---

## 12. Hai chương

### Chương 1 — Zap! / Xẹt!
**recap:** Sáng thứ Bảy, rạp Sao Mai chiếu miễn phí bộ phim tài liệu “Our Old Streets” của anh Quân cho lớp 6A và 6B. Nhưng lúc 8 giờ 10, anh Quân bị điện giật nhẹ khi bật máy chiếu, ngất một lúc, bỏng nhẹ tay. Cấp cứu đã khám: anh không sao. Phim phải dời đến 10 giờ. Đó là tai nạn, hay có người cố ý? Việc đầu tiên: hỏi anh Quân, rồi lên phòng máy chiếu.

**Mục tiêu (mỗi mục 2 gợi ý, gợi ý 2 chỉ chỗ bấm):**
1. Hỏi anh Quân — done `beat:fm_quan_talk`
   - Anh Quân, kỹ thuật viên của rạp, đang nghỉ cạnh chiếc ghế dài trong sảnh, tay quấn băng trắng.
   - Ở sảnh, bấm vào anh Quân đứng bên phải chiếc ghế dài, phía dưới phòng.
2. Lên phòng máy chiếu: xem dây điện, tờ giấy dưới gầm bàn, bảng kiểm tra; hỏi ông Kiên — done `clue:fm_cable`, `clue:fm_page`, `beat:fm_check_look`, `stmt:kien_tv`
   - Phòng máy chiếu ở trên lầu: cửa ghi “Projection Room” ở tường trên của sảnh. Xem sợi dây điện trước, rồi mới xem những thứ khác.
   - Ở phòng máy chiếu, bấm vào sợi dây điện trên sàn, bên phải máy chiếu. Rồi bấm vào tờ giấy sát gầm bàn máy chiếu, bảng kiểm tra trên tường phía trên, và ông Kiên đứng bên phải phòng.
3. Ra hẻm sau: hỏi bà Tuyết, rồi xem ổ khoá cửa sau — done `stmt:tuyet_eight`, `clue:fm_wire`
   - Hẻm sau là cửa ghi “Back Lane” ở tường trái của sảnh. Hãy xem sợi dây điện trên lầu trước khi hỏi bà Tuyết.
   - Ở hẻm sau, bấm vào bà Tuyết đứng bên phải quán nước chè. Rồi bấm vào ổ khoá trên tường, ngay bên phải cửa sau (phía trên).
4. Ở sảnh: hỏi cô Trâm, xem chiếc áo mưa, xem TV và nghe Phong — done `stmt:tram_bakery`, `beat:fm_coat_look`, `beat:fm_tv_look`, `beat:fm_phong_kien`
   - Cô Trâm bán bỏng ngô ở quầy trong sảnh. Hỏi bà Tuyết trước khi xem áo mưa; hỏi ông Kiên trước khi nghe Phong.
   - Ở sảnh, bấm vào cô Trâm đứng sau quầy bên trái; bấm vào chiếc áo mưa vàng trên tường và chiếc TV trên tường phía trên quầy; rồi bấm vào Phong đứng bên phải sảnh.
5. Vào phòng chiếu: xem hàng ghế đầu — done `clue:fm_crane`
   - Phòng chiếu là cửa ghi “Cinema Hall” ở tường phải của sảnh. Hai lớp đang chờ trong đó.
   - Ở phòng chiếu, bấm vào con hạc giấy trên chiếc ghế cuối hàng ghế đầu, bên phải, gần chỗ Lan đứng.

**Cảnh cuối chương 1 (`end`):**
1. nar: 9 giờ. Bác Long tới, xách hai thùng nước cho hai lớp. Bạn kể cho bác nghe mọi chuyện và đưa bác xem sợi dây thép trong sổ tay.
2. say long: **A thin wire in the lock… I know this trick. At Mr. Tu’s restaurant, the storeroom lock opens with a thin wire too.** / Một sợi dây thép trong ổ khoá… Bác biết mẹo này. Ở nhà hàng của bác Tư, ổ khoá kho cũng bị mở bằng một sợi dây thép nhỏ.
3. nar: Đúng lúc ấy, cửa trước mở ra. Một người đàn ông bước vào: mũ lưỡi trai đen, áo khoác tối màu, dưới nách kẹp một tờ báo cuộn tròn.
4. say khang: **Good morning, Mr. Kien! I hear there’s a problem with your projector. What a pity! Can we talk about your cinema now?** / Chào ông Kiên! Nghe nói máy chiếu của ông có chuyện. Tiếc quá nhỉ! Giờ mình bàn chuyện cái rạp của ông được chưa?
5. nar: Bạn nhận ra ngay khuôn mặt ấy: “anh giao rau” ở nhà hàng của bác Tư, người đánh rơi tấm danh thiếp QUACH PHAT COMPANY · Khang · Assistant. Ở chợ Tết, Lực cũng khai ra “anh Khang”. Nhưng lời của Lực chưa đủ làm bằng chứng, nên đến giờ Khang vẫn ung dung đi lại.
6. say phong: **It’s him! The man from the restaurant! Mr. Long, catch him!** / Là hắn! Người ở nhà hàng! Bác Long, bắt hắn đi!
7. say long: **Not so fast, Phong. We think it’s him, but thinking isn’t enough. A good detective always needs proof.** / Từ từ đã, Phong. Mình nghĩ là hắn, nhưng nghĩ thôi thì chưa đủ. Một thám tử giỏi luôn cần bằng chứng.
8. vocab `alibi`
9. say long: **First, check everybody’s alibi. Where is everybody at eight o’clock on Friday evening?** / Trước hết, kiểm tra chứng cứ ngoại phạm của mọi người. Tám giờ tối thứ Sáu, mỗi người ở đâu?
10. doc `fm_alibi`
11. nar: Ông Kiên nói lúc ấy ông đang lên TV, nhưng Phong nghi chương trình có thể không phát trực tiếp. Cô Trâm nói cô ở nhà bà Hạnh. Còn người của Công ty Quách Phát, người đến rạp mỗi chiều thứ Sáu và biết chỗ treo chìa khoá… hắn sẽ nói gì?
12. **order `fm_order_proof`** — Xếp lại lời bác Long dặn: “Một thám tử giỏi luôn cần bằng chứng.” → **A good detective always needs proof.** (extra: `never`; words: alibi)
13. say phong: **OK, OK. Proof first. But I’m watching him!** / Thôi được, thôi được. Bằng chứng trước đã. Nhưng tớ sẽ để mắt tới hắn!
14. chapter

### Chương 2 — No Match Tonight / Tối nay không có trận đấu
*(Không dùng lại tên vụ cho chương 2 vì “Was” là thì quá khứ.)*
**recap:** Dây điện máy chiếu bị cố ý cắt sau 6 giờ tối thứ Sáu. Bà Tuyết thấy một người mặc áo mưa dài màu tối mở cửa sau bằng một thứ nho nhỏ lúc 8 giờ, 8 giờ 30 thì chạy mất; trong ổ khoá còn sợi dây thép, đúng mẹo ở nhà hàng bác Tư. Dưới gầm bàn máy chiếu có trang TV ướt của tờ báo thứ Năm, dòng bóng đá được khoanh bút. Ông Kiên nói lúc 8 giờ ông lên TV trực tiếp; cô Trâm nói cô ở nhà bà Hạnh. Và Khang, người của Quách Phát, vừa bước vào rạp. Bác Long dặn: phải có bằng chứng.

**Mục tiêu:**
1. Hỏi Khang — done `stmt:khang_tv`
   - Khang (mũ lưỡi trai đen) đang đứng chờ ông Kiên trong sảnh, cạnh tấm áp phích phim.
   - Ở sảnh, bấm vào Khang đứng bên trái tấm áp phích phim, phía trên.
2. Cùng Phong xem lại trang báo ướt — done `clue:fm_paper`
   - Phong để ý tờ báo Khang kẹp dưới nách. Hỏi Khang xong thì nói chuyện với Phong.
   - Ở sảnh, bấm vào Phong đứng bên phải sảnh.
3. Vào phòng chiếu hỏi Lan về cô Trâm, và hỏi Minh — done `clue:fm_receipt`, `stmt:minh_match`
   - Tối thứ Sáu Lan ở nhà. Minh mê bóng đá: hỏi Khang trước rồi hãy hỏi Minh.
   - Ở phòng chiếu, bấm vào Lan đứng ở lối bên phải, gần hàng ghế đầu. Rồi bấm vào Minh đứng ngay phía dưới Lan.
4. Xem lịch phát sóng của chị Thu Hà — done `clue:fm_schedule`
   - Chị Thu Hà vừa tới sảnh. Chị có danh sách các chương trình thật tối thứ Sáu. Hỏi Khang trước đã.
   - Ở sảnh, bấm vào chị Thu Hà đứng phía dưới, bên phải quầy bỏng ngô.
5. Hỏi lại Khang về trận bóng — done `flag:fm_khang_lie`
   - Có lịch phát sóng thật rồi, hãy hỏi lại Khang về trận bóng của hắn.
   - Ở sảnh, bấm vào Khang đứng bên trái tấm áp phích phim.
6. Ra hẻm sau gặp bác Long, cùng xếp lại các việc theo giờ — done `beat:fm_long_wire`, `flag:fm_timeline`
   - Bác Long đang đứng canh ở hẻm sau. Bác muốn cùng bạn xếp các việc từ tối thứ Sáu tới sáng thứ Bảy, khi sổ tay đã đủ manh mối.
   - Hẻm sau là cửa ghi “Back Lane” ở tường trái của sảnh. Ở đó, bấm vào bác Long đứng cạnh cửa sau, phía trên.

**Cảnh cuối chương 2 (`end`):**
1. nar: 9 giờ 45. Mọi người tập trung ở sảnh: cô Mai, anh Quân, ông Kiên, cô Trâm, Khang, chị Thu Hà, Lan, Nam, Minh, Phong và Vy. Bác Long lặng lẽ ra đứng ở hẻm sau, ngay cạnh cửa sau.
2. say kien: **The electrician is here, detective. But first: do you know the answer?** / Thợ điện tới rồi, thám tử. Nhưng trước hết: cháu biết đáp án chưa?
3. nar: Trước khi trả lời, hãy mở **sổ tay** vụ án và xem lại các manh mối: dây điện bị cắt, trang báo ướt dưới gầm bàn, sợi dây thép trong ổ khoá, con hạc giấy, giấy ghi tiền của bà Hạnh, lịch phát sóng thật, tờ báo của Khang. Rồi chọn người đã cắt dây điện và manh mối chứng minh điều đó.
4. **accuse `fm_who`**
   - q: Ai đã cắt dây điện của máy chiếu? Manh mối nào chứng minh?
   - whoQ: 1. Người đó là ai?
   - who: `kien`, `tram`, `khang` · culprit: `khang`
   - evid: `fm_cable`, `fm_page`, `fm_wire`, `fm_crane`, `fm_receipt`, `fm_schedule`, `fm_paper` (cả 7 manh mối)
   - ev: `fm_schedule`, `fm_paper`
   - whyWho:
     - `kien`: Lịch phát sóng ghi: 8:00–8:30, Xu Dong Tonight phát TRỰC TIẾP, khách mời là ông Kiên. Chị Thu Hà còn xem ông trên TV, khán giả gọi điện vào hỏi. Lúc người mặc áo mưa ở rạp, ông Kiên đang ở trường quay. Hơn nữa, ông có đủ mọi chìa khoá, đâu cần mở cửa sau bằng dây thép.
     - `tram`: Giấy ghi tiền của bà Hạnh và lời Lan: từ 7:45 đến 8:35, cô Trâm ở nhà bà Hạnh, xem Bếp Vui cùng bà. Áo mưa của cô màu vàng, còn người ở cửa sau mặc áo mưa màu tối.
   - whyEv: Manh mối này chưa nối việc cắt dây với một người cụ thể. Hãy tìm manh mối phá được chứng cứ ngoại phạm của một người, hoặc cho thấy đồ của người đó nằm trong phòng máy chiếu.
   - whyE:
     - `fm_cable`: Vết cắt thẳng cho biết có người cố ý cắt dây, nhưng chưa cho biết là ai.
     - `fm_page`: Trang báo ướt cho biết kẻ gian mang theo trang TV có trận bóng được khoanh tròn. Nhưng chỉ riêng nó chưa cho biết là của ai: phải có tờ báo bị mất trang 7 của Khang mới thấy hai mép rách khớp nhau.
     - `fm_wire`: Sợi dây thép cho biết kẻ gian mở cửa không cần chìa khoá, giống mẹo ở nhà hàng. Đó là một gợi ý, nhưng chưa đủ: ai cũng có thể học mẹo ấy, và lúc này Khang vẫn có chứng cứ ngoại phạm.
     - `fm_crane`: Con hạc giấy là một bí ẩn khác. Nó không cho biết ai cắt dây điện.
     - `fm_receipt`: Giấy ghi tiền giúp loại cô Trâm, nhưng không cho biết ai là kẻ gian.
   - why: Đúng rồi! Khang nói lúc 8 giờ tối thứ Sáu hắn ở nhà xem trực tiếp trận bóng trên Sport TV, còn kể Tiến ghi hai bàn. Nhưng lịch phát sóng thật ghi rõ: trận đấu bị hoãn vì mưa to ở Nam Định, lúc 8 giờ Sport TV chiếu bơi lội (bà Tuyết cũng xem bơi lội lúc ấy, còn Minh thì buồn vì không có bóng đá). Trận bóng ấy không hề có! Khang lấy tên Tiến, số 9, từ trang TV của tờ báo thứ Năm, và trang báo ấy lại nằm dưới gầm bàn máy chiếu, khớp khít với mép rách trên tờ báo của hắn. Người mặc áo mưa tối thứ Sáu chính là Khang!
5. say khang: **Proof? A newspaper page and a TV programme? Ha! I’m going.** / Bằng chứng á? Một trang báo với một chương trình TV à? Ha! Tôi đi đây.
6. nar: Khang quay người, chạy vụt qua cửa bên trái, lao ra hẻm sau… và suýt đâm sầm vào một người đang đứng chắn ngay giữa hẻm: bác Long.
7. say long: **Not this time, Khang. The police are here.** / Lần này thì không được đâu, Khang. Công an tới rồi.
8. nar: Hai chú công an phường bước vào hẻm. Khang cúi đầu, rồi nhận hết. Tối thứ Năm, hắn đọc trang TV, thấy trận bóng tám giờ tối thứ Sáu, bèn xé trang báo nhét vào túi để nhớ mà bịa chứng cứ ngoại phạm. Năm giờ chiều thứ Sáu, tới rạp gặp ông Kiên, hắn thấy tấm áp phích phim và để ý chỗ treo chìa khoá. Tám giờ tối, giữa trời mưa, hắn mặc áo mưa dài, mở cửa sau bằng sợi dây thép, lấy chìa khoá lên phòng máy chiếu, cắt một đoạn vỏ dây điện để sáng hôm sau máy chiếu hỏng và rạp trông thật nguy hiểm. Lúc cúi xuống, trang báo rơi khỏi túi mà hắn không biết. Hắn đâu ngờ trận bóng bị hoãn vì mưa.
9. say me: **Khang, who pays you? Quach Phat Company?** / Khang, ai trả tiền cho anh? Công ty Quách Phát à?
10. say khang: **I’m not saying anything. Nobody pays me. That’s all.** / Tôi không nói gì hết. Chẳng ai trả tiền cho tôi cả. Hết.
11. **mcq `fm_q_why`** (words: documentary)
    Q: Vì sao Khang cắt dây điện của máy chiếu?
    - ✔ Because Quan’s film says “No” to the shopping centre, and Khang works for Quach Phat Company.
    - ✘ Because Khang wants to watch the film for free. — *Phim vốn đã chiếu miễn phí. Khang muốn bộ phim KHÔNG được chiếu, vì nó phản đối trung tâm thương mại của Quách Phát.*
    - ✘ Because Khang wants to work at the cinema. — *Khang làm cho Công ty Quách Phát, công ty muốn mua rạp để xây trung tâm thương mại. Bộ phim nói “không” với kế hoạch đó.*
12. say long: **He isn’t talking now. But the police can find out. Well done, detective. And well done, Phong!** / Bây giờ hắn không chịu nói. Nhưng công an sẽ tìm ra. Giỏi lắm, thám tử. Cả Phong nữa, giỏi lắm!
13. nar: 10 giờ, chú thợ điện thay xong sợi dây mới. Đèn trong phòng chiếu tắt dần, máy chiếu sáng lên, và bộ phim “Our Old Streets” bắt đầu. Trên màn ảnh, bà Hạnh đứng trong tiệm bánh, cười hiền: “Tiệm bánh này đã ở phố Bạch Đằng năm mươi năm.” Cả rạp vỗ tay. Anh Quân giơ bàn tay quấn băng lên vẫy, cười rạng rỡ. Ông Kiên lau nước mắt.
14. say quan: **Thank you, detective. Thank you, Phong. My film is on the big screen!** / Cảm ơn em, thám tử. Cảm ơn em, Phong. Phim của anh được chiếu trên màn ảnh lớn rồi!
15. say kien: **Quan, I’m sorry. Your film is beautiful. My cinema isn’t for sale!** / Quân, tôi xin lỗi. Phim của cậu đẹp lắm. Rạp của tôi không bán nữa!
16. say lan: **Grandma is in the film! Now everybody knows our bakery. I hope Mum and Dad keep it.** / Bà tớ được lên phim! Giờ thì ai cũng biết tiệm bánh nhà tớ. Tớ mong bố mẹ giữ tiệm lại.
17. say phong: **Detective… in every case, we work together. Let’s be a real team. A team with a name!** / Thám tử này… vụ nào chúng mình cũng làm cùng nhau. Mình lập một đội thật đi. Một đội có tên hẳn hoi!
18. say me: **Good idea! What name?** / Ý hay đấy! Tên gì?
19. say phong: **The Xu Dong Detective Team! Because Hai Duong is Xu Dong, our old land!** / Đội thám tử Xứ Đông! Vì Hải Dương là xứ Đông, vùng đất xưa của chúng mình!
20. **write `fm_w_team`** — Viết vào sổ tay tên đội mới. Viết câu: “Chúng mình là Đội thám tử Xứ Đông.”
    model: **We are the Xu Dong Detective Team.**
    accepted:
    - `{We are|We’re} the Xu Dong Detective Team{|, Phong}.`
    - `{Phong, |}{we are|we’re} the Xu Dong Detective Team.`
21. say long: **A good name for a good team.** / Một cái tên hay cho một đội giỏi.
22. say thuha: **The Xu Dong Detective Team! That’s my next story!** / Đội thám tử Xứ Đông! Đó sẽ là bài báo tiếp theo của chị!
23. nar: Bạn mở sổ tay, xếp sáu con hạc thành một hàng: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET. “Hãy cứu những cửa hàng cũ trên phố Bạch Đằng.” Câu đã đủ. Nhưng ai là người gấp những con hạc ấy, và vì sao? Ở hàng ghế đầu, Vy ngồi im, mắt không rời những con phố cũ trên màn ảnh. Hãy xem Bảng điều tra ở nhà bạn.
24. finish

---

## 13. Đếm thử thách: 32 (trong khoảng 24–34)

intro 1 (`fm_q_happen`) · fm_quan_talk 2 (`fm_ask_when`, `fm_quan_time`) · fm_cable_look 2 (`fm_q_cut`, `fm_w_purpose`) · fm_page_look 1 (`fm_read_guide`) · fm_check_look 1 (`fm_read_check`) · fm_kien_talk 1 (`fm_kien_live`) · fm_tuyet_talk 2 (`fm_ask_see`, `fm_q_tuyet_how`) · fm_lock_look 1 (`fm_fill_so`) · fm_tram_talk 1 (`fm_q_tram`) · fm_coat_look 1 (`fm_fill_but`) · fm_phong_kien 1 (`fm_w_kien`) · fm_seat_look 1 (`fm_q_crane`) · cuối chương 1: 1 (`fm_order_proof`) · fm_khang_talk 2 (`fm_ask_khang`, `fm_khang_listen`) · fm_phong_fit 1 (`fm_q_fit`) · fm_lan_tram 1 (`fm_w_tram`) · fm_minh_match 1 (`fm_minh_why`) · fm_thuha_talk 1 (`fm_read_schedule`) · fm_khang_lie 1 (`fm_contra_tv`) · fm_kien_khang 1 (`fm_fill_because`, nhịp không bắt buộc) · fm_long_wire 1 (`fm_q_friday`) · fm_long_time 1 (`fm_time`) · cuối chương 2: 3 (`fm_who`, `fm_q_why`, `fm_w_team`) · câu hỏi nhanh của bài học 3 (`fm_q_wh`, `fm_q_tv`, `fm_q_conj`).

Các loại: mcq 15 (nghe: `fm_quan_time`, `fm_kien_live`, `fm_khang_listen`, `fm_minh_why`; nhìn ảnh: `fm_q_cut`, `fm_q_fit`) · order 4 · fill 3 · read 3 · write 4 · contra 1 · timeline 1 · accuse 1. Không có mcq nào bắt đầu bằng “Ai đã / Ai đang” (câu `fm_who` là `accuse`).
*(Nếu cần bớt cho vừa 30 phút: bỏ nhịp không bắt buộc `fm_kien_khang` → 31.)*

---

## 14. Phần của vụ trong câu chuyện lớn (`cases/mua-1.js`)

**Con hạc:** `C.crane = { n: 6, word: 'BACH DANG STREET' }` — trên chiếc ghế cuối hàng đầu (bên phải) của phòng chiếu rạp Sao Mai. Giấy trắng, chữ in hoa mực xanh. Tìm thấy lúc 8 giờ 45; lúc 8 giờ 30 hàng ghế đầu còn trống (cô Mai).

**Ghi chú trên Bảng điều tra (`C.notes`):**
- `fm_crane6` · `cranes` · Con hạc giấy thứ sáu, con cuối cùng: trên chiếc ghế cuối hàng đầu, phòng chiếu rạp Sao Mai, sáng thứ Bảy. Giấy trắng, chữ BACH DANG STREET in hoa bằng mực xanh. Cô Mai vào phòng lúc 8 giờ 30, hàng ghế đầu còn trống; 8 giờ 45 em tìm thấy con hạc. Trong mười lăm phút ấy, lớp 6A và 6B đã ở trong phòng: Lan, Nam, Minh, Vy và các bạn. Câu đã đủ: SAVE THE OLD SHOPS ON BACH DANG STREET — Hãy cứu những cửa hàng cũ trên phố Bạch Đằng!
- `fm_vy` · `cranes` · Vy (6B) đi xem phim cùng lớp, đứng ở lối đi bên trái, sát đầu hàng ghế đầu, lặng lẽ vuốt phẳng một tờ giấy trắng. Vy nói: “Tớ muốn xem những con phố cũ… trước khi chúng mất đi.”
- `fm_thuha` · `thuha` · Chị Thu Hà tới rạp lúc 9 giờ 15, sau khi con hạc BACH DANG STREET đã nằm trong sổ tay của em. Chị mang danh sách chương trình thật các kênh TV gửi toà báo: nhờ nó mà phá được chứng cứ ngoại phạm của Khang. Chị sẽ viết bài về Đội thám tử Xứ Đông.
- `fm_khang` · `quach` · Vụ rạp Sao Mai: Khang cắt dây điện máy chiếu để bộ phim phản đối trung tâm thương mại không được chiếu. Hắn nói tối thứ Sáu ở nhà xem trực tiếp trận bóng, nhưng **lịch phát sóng** ghi trận đấu bị hoãn vì mưa (manh mối `fm_schedule`). Trang báo hắn đánh rơi ở phòng máy chiếu khớp với tờ báo của hắn. Sợi dây thép trong ổ khoá: cùng mẹo ở nhà hàng bác Tư. Khang bị công an bắt nhưng **không chịu nói ai thuê**: “Chẳng ai trả tiền cho tôi cả.” Ông Kiên kể: người của Quách Phát đến rạp mỗi chiều thứ Sáu, đòi mua rạp.
- `fm_phong` · `phong` · Vụ rạp Sao Mai: Phong nêu ý hay (chương trình TV có thể không phát trực tiếp), rồi ghép trang báo ướt vào tờ báo của Khang. Lần này Phong nói: “Tớ muốn có bằng chứng thật.” Cuối vụ, Phong và em lập **Đội thám tử Xứ Đông**.
- `fm_long` · `long` · Bác Long nhận ra mẹo mở khoá bằng sợi dây thép, giống ở nhà hàng bác Tư. Bác dạy: “Nghĩ thôi thì chưa đủ. Thám tử giỏi luôn cần bằng chứng.” Bác đứng chặn ở hẻm sau, giúp công an bắt Khang.
- `fm_bakery` · `bakery` · Sau Tết, tiệm bánh nhà Lan vẫn vắng, bố mẹ Lan vẫn tính bán tiệm. Trong bộ phim của anh Quân, bà Hạnh kể về tiệm bánh năm mươi năm trên phố Bạch Đằng; cả rạp vỗ tay. Ông Kiên quyết không bán rạp nữa. Lan mong bố mẹ cũng giữ tiệm lại.

*(Hạt giống cho Vụ 8 theo 00-chung.md §4: hạc ở trên ghế hàng đầu; có mặt Vy (6B đi xem phim), cùng Lan, Nam, Minh, Phong; lịch phát sóng `fm_schedule` ghi trận bóng bị hoãn vì mưa; Khang bị bắt nhưng không nói ai thuê. Anh Tuấn không có mặt và không được nhắc tới. Chị Thu Hà tới sau khi con hạc đã được tìm thấy: khớp với Vụ 5, không mâu thuẫn gì.)*

**Sợi chỉ đỏ (`C.links`):** `[['cranes', 'bakery'], ['quach', 'long'], ['quach', 'bakery']]`
*(cranes–bakery: câu trên sáu con hạc nói về phố Bạch Đằng và các cửa hàng cũ; quach–long: bác Long giúp bắt Khang; quach–bakery: Quách Phát muốn mua cả phố, trong đó có tiệm bánh và rạp Sao Mai.)*

**Bài báo (`C.news`)** — no 6 · by Thu Ha · picture `fm_schedule`
- headline: **No Match on Friday!** / Thứ Sáu làm gì có trận bóng!
  *(Không dùng tên vụ làm tiêu đề báo vì “Was” là thì quá khứ.)*
- Quan, the technician of Sao Mai Cinema, gets a small electric shock on Saturday morning. He is OK now. / Anh Quân, kỹ thuật viên rạp Sao Mai, bị điện giật nhẹ vào sáng thứ Bảy. Giờ anh đã ổn.
- Someone cuts the projector cable on purpose on Friday evening. / Có người cố ý cắt dây điện máy chiếu vào tối thứ Sáu.
- A man says: “I’m at home. I’m watching the football on TV.” But there isn’t a match on Friday: it’s off because of the rain! / Một người đàn ông nói: “Tôi ở nhà. Tôi đang xem bóng đá trên TV.” Nhưng thứ Sáu làm gì có trận đấu nào: trận đấu bị hoãn vì mưa!
- The police take the man. Quan’s film about our old streets is on at ten, and everybody claps. / Công an đã đưa người đàn ông đi. Phim của anh Quân về những con phố cũ được chiếu lúc mười giờ, và mọi người vỗ tay.
- Our two young detectives now have a team: the Xu Dong Detective Team! / Hai thám tử nhỏ của chúng ta giờ đã có một đội: Đội thám tử Xứ Đông!
- next: Số sau: Uỷ ban họp bàn việc xây trung tâm thương mại trên phố Bạch Đằng. Ai đứng sau mọi chuyện? Và ai là người gấp những con hạc giấy?

---

## 15. Từ cho `C.dict` (dự kiến; chạy bài kiểm tra để bổ sung từ còn thiếu)

cinema=rạp chiếu phim (có trong vocab) · lobby=sảnh · hall=phòng lớn, phòng chiếu · upstairs=trên lầu · room=phòng · screen=màn ảnh · seat / seats=ghế · row=hàng (front row = hàng đầu) · front=phía trước · film / films=bộ phim · free=miễn phí; rảnh (free time = thời gian rảnh) · classes=các lớp · old=cũ, già · streets=những con phố · shops=những cửa hàng · shopping centre=trung tâm thương mại · centre=trung tâm · keep=giữ · come / comes=đến · see=xem, thấy · technician (vocab) · look after=trông coi · lights=đèn · touch=chạm · zap=xẹt (tiếng điện giật) · small=nhỏ · hand=bàn tay · hurts=đau · really=thật sự · only=chỉ · children=các em, các cháu · worry=lo lắng · electrician=thợ điện · calling=đang gọi · start / starts=bắt đầu · ends=kết thúc · accident=tai nạn · find out=tìm ra · questions=câu hỏi · hospital=bệnh viện · ill=ốm · everything=mọi thứ · check / checks=kiểm tra · lock (vocab) · key=chìa khoá · hangs=treo · hook=cái móc · snack bar=quầy đồ ăn vặt · everybody=mọi người · closed=đóng cửa · open=mở cửa · turn on=bật · mice=những con chuột · teeth=răng · marks=vết · cut / cuts=cắt; vết cắt · straight=thẳng · clean=gọn, sạch · breaks=hỏng, gãy · broken=hỏng · power=điện, nguồn điện · off=tắt; bị hoãn · adult=người lớn · never=không bao giờ · remember=nhớ · piece=mẩu, mảnh · paper=giấy; tờ báo · falls=rơi; ngã · under=dưới · table=bàn · figure=cái bóng, hình người · raining=đang mưa · evening=buổi tối · morning=buổi sáng · moment=chốc lát · eyes=mắt · closes / opens=nhắm, đóng / mở · newspaper=tờ báo · page=trang · TV=ti vi · star=ngôi sao · number=số · goals=bàn thắng · football=bóng đá · weather=thời tiết · spring rolls=nem rán · tasty=ngon · kitchen=bếp · happy=vui · chef=đầu bếp · tonight=tối nay · guest=khách mời · studio=trường quay · phone in=gọi điện vào (chương trình) · tie=cà vạt · red=đỏ · tape=băng ghi hình (on tape = ghi hình sẵn) · popcorn=bỏng ngô · drinks=đồ uống · cakes=bánh · sell=bán · buy / buying=mua · bright=sáng · café=quán cà phê · big=to · dong=đồng · thousand=nghìn · sixty=sáu mươi · hundred=trăm · together=cùng nhau · house=ngôi nhà · homework=bài tập về nhà · customer=khách hàng · week=tuần · twice=hai lần · Friday / Saturday / Sunday / Thursday=thứ Sáu / thứ Bảy / Chủ nhật / thứ Năm · quarter=một phần tư (a quarter to eight = 8 giờ kém 15) · half past=rưỡi · past=hơn (giờ) · twenty-five=hai mươi lăm · business=chuyện làm ăn · meeting=cuộc họp · home=nhà · of course=tất nhiên · rain=mưa · heavy=to, nặng (heavy rain = mưa to) · go out=ra ngoài · newspaper=tờ báo · never mind=kệ nó, không sao · busy=bận · kids=mấy đứa nhóc · go away=đi chỗ khác · person=người · dark=tối màu, tối · face=khuôn mặt · something=thứ gì đó · runs away=chạy mất · swimming=bơi lội · swimmers=người bơi · fastest=nhanh nhất · sport=thể thao · tea=nước chè · sun=nắng, mặt trời · hot=nóng · thin=mảnh, nhỏ · wire=sợi dây thép · straight=thẳng · scratches=vết xước · new=mới · without=không có · restaurant=nhà hàng · storeroom=nhà kho · trick=mẹo · same=giống nhau · police=công an · officer=nhân viên (police officer = công an) · retired=đã nghỉ hưu · order=thứ tự · clear=rõ ràng · times=giờ giấc · arrives=đến nơi · pays=trả tiền · gets=bị, nhận · proof=bằng chứng · thinking=suy nghĩ · enough=đủ · fast=nhanh · catch=bắt · watching=đang theo dõi; đang xem · ideas=ý tưởng · fun=vui · better=tốt hơn · anybody=bất cứ ai · fits=khớp · edge=mép · torn=bị rách · wet=ướt · comes from=lấy từ, đến từ · different=khác nhau · days=ngày · real=thật · send=gửi · story=bài báo · office=toà báo, văn phòng · people=mọi người · sorry=xin lỗi · beautiful=đẹp · sale=bán (for sale = để bán) · hope=mong · team=đội · name=tên · land=vùng đất · idea=ý tưởng · claps=vỗ tay · takes=đưa đi · young=trẻ, nhỏ tuổi · sister=chị, em gái · little=nhỏ · boring=chán · usually=thường · nothing=không có gì · good=hay, tốt · sleeping=đang ngủ · talking=đang nói · says=nói · isn’t talking=không chịu nói · wants=muốn · angry=tức giận · afraid=sợ · honestly=thật lòng · company=công ty · poster=áp phích · sixty years old=sáu mươi tuổi · quiet=vắng, yên tĩnh · money=tiền · show=chiếu (phim) · documentaries (dạng của vocab) · why / how / often / when / who / where / what=các từ để hỏi (thường đã có trong `cases/tu-dien.js`).
Thêm (chạy thử với từ điển chung thấy còn thiếu): another=một… khác · any=nào (not any = không… nào) · aren’t=không là (are not) · around=xung quanh · by=của, do (a film by Quan) · call=gọi · city=thành phố · clock=đồng hồ · down=xuống (falls down = ngã xuống) · empty=trống · favourite=yêu thích nhất · hear=nghe nói · how=thế nào, bằng cách nào · keys=chùm chìa khoá · love / loves=yêu, rất thích · make / makes / making=làm · man=người đàn ông · many=nhiều · mine=của tôi · minutes=phút · miss=bỏ lỡ · pity=điều đáng tiếc (What a pity! = Tiếc quá!) · sad=buồn · sit down=ngồi xuống · stay=ở lại · sure=chắc chắn · until=cho tới · up=lên · watch=xem, theo dõi · yellow=màu vàng · six / seven / eight / nine / ten / twenty=sáu / bảy / tám / chín / mười / hai mươi · we’re=chúng mình là (we are). Từ của `C.vocab` (cinema, projector, cable, electric shock, on purpose, match, live, programme, channel, cartoon, news, raincoat, lock, score, schedule, alibi…) đã có nghĩa qua phần từ vựng.
Thêm sau khi soát lại: floor=sàn nhà · wrong=sai · list=danh sách · television=ti vi, truyền hình · shows=cho thấy, ghi · well=rõ, giỏi.

---

## 16. Vì sao vụ này công bằng (để người duyệt kiểm tra)

- **Tai nạn hay cố ý:** chương 1 cho trẻ tự loại giả thuyết “chuột gặm” của ông Kiên: vết cắt thẳng, gọn, không có vết răng (thử thách nhìn ảnh `fm_q_cut`). Bảng kiểm tra và lời anh Quân: 6 giờ tối thứ Sáu dây còn tốt.
- **Giờ vụ án:** bà Tuyết thấy người mặc áo mưa dài màu tối mở cửa sau lúc 8:00, chạy mất lúc 8:30; bà biết giờ nhờ chương trình bơi lội trên TV. Rạp đóng cửa tối thứ Sáu. Phim mở đầu cũng ghi 8:00 tối thứ Sáu.
- **Ông Kiên** bị nghi vì: muốn bán rạp, có đủ chìa khoá, từng bảo Quân đừng chiếu phim, đổ cho chuột. Bị loại vì: lịch phát sóng ghi Xu Dong Tonight **phát trực tiếp** 8:00–8:30, khách mời là ông; chị Thu Hà xem ông trên TV, khán giả gọi điện vào. Ý của Phong (“có khi chương trình ghi hình sẵn”) được trả lời đàng hoàng bằng chữ LIVE trên lịch và lời chị Thu Hà.
- **Cô Trâm** bị nghi vì: ủng hộ trung tâm thương mại, không thích phim, có chìa khoá cửa sau, có áo mưa dài còn ướt. Bị loại vì: giấy ghi tiền của bà Hạnh (7:45–8:35) và lời Lan (ngồi làm bài cạnh bà và cô); áo mưa của cô màu vàng, không phải màu tối; áo ướt vì sáng nay trời mưa (ai cũng thấy).
- **Khang**: chứng cứ ngoại phạm “xem trực tiếp trận bóng lúc 8 giờ trên Sport TV, Tiến ghi hai bàn”. Bị phá bằng **lịch phát sóng thật**: trận đấu bị hoãn vì mưa, Sport TV chiếu bơi lội. Hai lời khác cùng chiều: bà Tuyết (xem Sport TV) kể lúc 8 giờ là bơi lội (chương 1, gợi ý sớm cho trẻ tinh ý); Minh buồn vì không có trận nào (chương 2). Vật chứng: trang TV ướt dưới gầm bàn máy chiếu, dòng bóng đá khoanh bút, có câu “Watch Tien, Hai Duong’s number 9!” (chính là nguồn của chi tiết “Tiến ghi hai bàn”), khớp với mép rách trên tờ báo thiếu trang 7 của Khang. Thêm: Khang đến rạp mỗi chiều thứ Sáu, biết chỗ treo chìa khoá (lời ông Kiên); sợi dây thép trong ổ khoá là mẹo của vụ nhà hàng (lời bác Long).
- Trẻ đã biết Khang là kẻ xấu từ Vụ 4, 6: vụ này không giấu điều đó, mà dạy một bài học công bằng: **nghĩ là hắn thì chưa đủ, phải có bằng chứng** (bác Long, và Phong tự nói “lần này tớ muốn có bằng chứng thật”). Hai nghi phạm kia có động cơ thật và manh mối đáng ngờ thật, nên trẻ vẫn phải loại từng người bằng sổ tay.
- **Tờ giấy dưới gầm bàn rơi lúc nào:** 6 giờ tối thứ Sáu anh Quân kiểm tra máy và quét sạch sàn rồi khoá phòng (lời khai `quan_check`). Vậy trang báo rơi xuống sau 6 giờ, không thể rơi lúc 5 giờ chiều khi Khang đi xem rạp cùng ông Kiên. Ông Kiên có đủ chìa khoá nên không cần dây thép; người ở cửa sau không có chìa khoá.
- Con hạc giấy, Vy, chị Thu Hà: hạt giống cho Vụ 8, không liên quan đến việc cắt dây; lời giải thích khi chọn sai đã nói rõ.

## 17. Ghi chú cho người dựng (`data.js`, `story.js`, `art.js`)

- **Hình `fm_schedule`** (ảnh bìa của vụ): một tờ giấy in bảng chương trình TV; dòng “Football: Hai Duong – Nam Dinh” bị gạch ngang, đóng dấu đỏ chéo “OFF — RAIN”; dòng dưới “Swimming” có biểu tượng người bơi nhỏ; dòng “Xu Dong Tonight (LIVE)” có chấm đỏ LIVE. Một biểu tượng đám mây mưa nhỏ ở góc.
- **Hình `fm_page`**: trang báo nhàu, loang vết nước xanh xám, một mép (mép trái) xé răng cưa; đầu trang “XU DONG NEWS · THURSDAY · 7”; các dòng chương trình; vòng tròn bút bi xanh quanh dòng “8:00 Sport TV: Football LIVE … Watch Tien, number 9!”.
- **Hình `fm_paper`**: tờ báo gấp đôi “XU DONG NEWS · THURSDAY”, các trang 6 và 8 lộ ra, giữa là mép giấy răng cưa còn sót lại của trang 7.
- **Hình `fm_fit`** (chỉ cho thử thách `fm_q_fit`): hai mảnh: mép răng cưa của trang 7 ướt và mép răng cưa còn lại trên tờ báo của Khang, áp sát vào nhau, khớp khít (cùng một đường răng cưa), vài mũi tên nhỏ chỉ chỗ khớp. Dòng “THURSDAY” in ở cả hai mảnh.
- **Hình `fm_cable`**: cận cảnh sợi dây đen, một đoạn vỏ bị mất, lõi đồng sáng; hai đầu vết cắt thẳng tắp. Góc hình có một ô nhỏ so sánh “mice” (vết gặm nham nhở) bị gạch chéo, để trẻ thấy khác nhau.
- **Hình `fm_wire`**: ổ khoá đồng cũ trên cửa sắt xanh, nhiều vết xước sáng quanh lỗ khoá, một sợi dây thép mảnh uốn cong thò ra.
- **Hình `fm_crane`**: hạc giấy trắng chữ BACH DANG STREET mực xanh, đặt trên đệm ghế nhung đỏ (dùng lại kiểu vẽ hạc của `cases/bracelet/art.js`).
- **Hình `fm_receipt`**: mảnh giấy kẻ ô viết tay, đầu ghi “HANH’S BAKERY” với hình chiếc bánh nhỏ, các dòng của tài liệu `fm_receipt`, chữ ký “Hanh”.
- Prop `film_cable` vẽ dây chạy ngang sàn với một chấm đồng sáng ở giữa; `film_page` là tờ giấy nhỏ nhàu màu xám vàng; `film_seat` là một ghế nhung đỏ đơn có con hạc trắng nhỏ trên đệm; `film_snack` có cái móc treo chìa khoá ở mép phải.
- Phim mở đầu: món `page` dùng prop `film_page`, `show` rồi `fall` tới đúng chỗ của thing `fm_page` (9.0, 3.0). Không câu nào chứa chuỗi “khang”.
- Tiền tố: mọi manh mối, phòng, nhịp, cờ, thử thách đều bắt đầu bằng `fm_`. Mã lời khai (`quan_check`, `khang_tv`…) không cần tiền tố, như các vụ trước; chú ý `fm_khang_talk` là nhịp, `khang_tv` là lời khai.
- `fm_phong` là một thing dùng cho cả hai chương (beat theo `ch=1` / `ch>=2`). `fm_khang`, `fm_thuha`, `fm_long` chỉ có ở chương 2 (`when: ['ch>=2']`).
- Chữ in hoa trong lời thoại (SAVE, THE, OLD, SHOPS, ON, BACH, DANG, STREET, OFF, LIVE, HANH) và tên riêng (Xu Dong, Sao Mai, Robot Max, Tien…) vào `C.names`. Ký hiệu ◯ trong `fm_guide` không phải chữ.
- Tên kênh TV đều là tên bịa (Kids TV, Sport TV, Channel 1, Xu Dong TV), tên báo bịa (Xu Dong News), tên cầu thủ bịa (Tien).
- Câu tiếng Anh tránh mọi dạng -ed: giấy ghi tiền ghi “Money: OK at 8:35 p.m.” (không “Paid”); sợi dây thép “isn’t straight” (không “bent”); “closed” (rạp đóng cửa) dùng như tính từ, như Vụ 5; “torn”, “broken” là tính từ (Vụ 5 đã dùng “broken”).
- Toạ độ ở mục 3 và 6 đã đặt để người không đứng trong đồ đạc: cô Trâm phía trên quầy (quầy trải y 2.95–3.85); anh Quân bên phải ghế dài; Khang bên trái áp phích; Lan và Minh ở lối bên phải phòng chiếu, Vy và Nam ở lối bên trái; ông Kiên bên phải dây điện. Chạy `node tools/choi-thu.js film …` và xem ảnh để chỉnh.
