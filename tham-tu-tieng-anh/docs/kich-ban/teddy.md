# Vụ 3 — The Girl in the Red Cap / Cô gái đội mũ đỏ (kịch bản)

Mã vụ: `teddy` · tiền tố manh mối, phòng, nhịp (beat), thử thách: `td_` · tên đồ đạc và kiểu sàn/tường tự vẽ: `teddy_…`
Đã đối chiếu với `docs/kich-ban/00-chung.md` (tên, hạt giống, con hạc, tiền tố, ngữ pháp) và `tests/content.test.js`.

**Ngữ pháp được dùng (tới Unit 3):** hiện tại đơn (be, have, động từ thường, always / never / every day), there is / there are, giới từ chỉ vị trí, ’s, **hiện tại tiếp diễn** (việc đang xảy ra + kế hoạch sắp tới: *He’s coming back at twelve o’clock*), tả ngoại hình (*is tall, has long hair, is wearing…*), tính cách (*kind, shy, confident…*), can / can’t, câu mệnh lệnh, let’s.
**Không có thì quá khứ.** Chuyện đã qua được kể bằng lời dẫn tiếng Việt, hoặc bằng hiện tại đơn kiểu “kể chuyện” như Vụ 2 (*She takes the bear. I hold her arm, and she pushes me.*). Không dùng so sánh hơn/nhất (Unit 4–5), không dùng *because* (Unit 7).

---

## 1. Thẻ vụ án

| Trường | Giá trị |
|---|---|
| id | `teddy` |
| title / titleVi | The Girl in the Red Cap / Cô gái đội mũ đỏ |
| grade · unit · order · size | 6 · 3 · 3 · `short` |
| place | `park` (Khu vui chơi) |
| after | `['bracelet']` |
| minutes | 30 |
| cover | `td_photo` |
| culprit | `dat` |
| start | `{ room: 'td_games', x: 10, y: 6.4 }` |
| focus | Tả ngoại hình và tính cách · Hiện tại tiếp diễn: She is wearing a red cap · be / have: She is tall, She has long hair |
| blurb | Thứ Bảy ở khu vui chơi. Một “cô gái” tóc dài đội mũ đỏ xô ngã anh Dũng rồi lấy mất con gấu bông giải nhất. Ba nhân chứng, ba người tóc dài. Ai mới thật sự là “cô gái” ấy? |
| names (tên riêng, không cần nghĩa) | Dung, Dat, Ngan, Thoa, Ti, Chi, Yen, Vy, Lan, Phong, Minh, Nam, Thu, Ha, Tuan, Sao, Mai, Hai, Duong, Bach, Dang, Mr, Mrs, SAVE, THE, VND, L |
| ranks (tối đa 32 × 10 = 320) | 0 Thám tử tập sự · 180 Thám tử nhí · 250 Thám tử tài ba · 290 Thám tử lừng danh |

**Mẹo của vụ:** cải trang. “Cô gái tóc dài đội mũ đỏ” thật ra là **Đạt** (15 tuổi), con trai, tóc ngắn, đội tóc giả dài thuê ở tiệm đồ hoá trang Sao Mai trong khu vui chơi. Đạt thay được áo, bỏ được tóc giả, nhưng **không kịp thay giày**.

---

## 2. Nhân vật

| Mã | Tên hiện trong game | Vai | Nghi phạm? | Ghi chú tính cách |
|---|---|---|---|---|
| `me` | (thám tử, người chơi) | | | nói “I”, được gọi là “detective” |
| `lan` | Lan | 6A, bạn thân, dẫn đường | | tốt bụng, chu đáo, hay nhắc Phong bình tĩnh; hơi buồn vì tiệm bánh vắng khách |
| `phong` | Phong | 6B, “thám tử” tự phong | | tự tin quá mức, đoán nhanh, vui tính; đoán sai hai lần (Vy, chị Chi) rồi phải làm chung với thám tử; tự tìm ra cái áo vàng; cuối vụ phục thám tử |
| `minh` | Minh | 6A, cao, chạy nhanh | | nhân chứng: đuổi theo “cô gái” mà không kịp |
| `nam` | Nam | 6A, đeo kính, mê máy ảnh | | chính xác, “máy ảnh tớ luôn ghi giờ”; bức ảnh 10:15 của Nam là manh mối lớn |
| `dung` | Dung | anh nhân viên gian trò chơi ném lon | | hiền, tốt bụng. Bị xô ngã, trẹo mắt cá chân, **ngất một lúc rồi tỉnh, chân đã băng, không sao** |
| `thoa` (mới) | Mrs. Thoa | bà bán bóng bay, nhân chứng 1 | | hiền hậu, để ý mọi thứ, ngày nào cũng bán cạnh ghế đá |
| `ti` (mới) | Ti | cậu bé 6 tuổi, nhân chứng 2 | | hồn nhiên: “Tớ bé nên tớ nhìn giày!” |
| `chi` (mới) | Chi | chị bán kem, 17 tuổi | **có** | cao, tóc dài đen, mặc áo phông vàng (đồng phục quầy kem); có một mũ đỏ treo trên móc cạnh quầy; đi dép xăng-đan trắng nhỏ |
| `vy` | Vy | 6B, bạn cùng lớp Phong | **có** | tóc dài, **nhỏ người (thấp)**, rất ít nói, thích gấp giấy, không đội mũ, áo xanh ngọc, ba lô hồng, giày hồng nhỏ |
| `dat` | Dat | anh trai của bé Ngân, 15 tuổi | **có — thủ phạm** | cao, tóc ngắn, áo xám, **giày thể thao to màu xanh có sọc trắng**; ngày nào cũng chơi ném lon mà chưa thắng; em gái Ngân đang ốm rất thích con gấu to; tốt bụng, quay lại mang nước cho anh Dũng |
| `yen` (mới) | Mrs. Yen | cô chủ tiệm đồ hoá trang Sao Mai | | vui vẻ, nói nhanh |
| `thuha` | Thu Ha | phóng viên | | đến **rất nhanh** (10:30, chỉ 15 phút sau khi anh Dũng ngã): nghi vấn đầu tiên về chị |
| `ngan` | Ngan | em gái Đạt, đang ốm | | chỉ xuất hiện qua cuộc gọi video ở cảnh cuối |

Đúng 3 người `suspect: true`: `dat`, `vy`, `chi`.

Hình tạm cho nhân vật mới (khai trong `data.js`: `TT.cast.looks.<mã> = TT.cast.looks.<mã> || {…}`):
- `thoa`: nữ, người lớn, tóc bạc búi, áo hoa tím, quần nâu.
- `ti`: nam, nhỏ xíu (trẻ em), tóc ngắn, áo xanh lá, quần đùi.
- `chi`: nữ, cao, tóc dài đen, áo vàng `#f2c94c`, quần trắng (không đội mũ: mũ đỏ treo ở quầy kem).
- `yen`: nữ, người lớn, tóc ngắn ngang vai (bob), đeo kính, áo hồng đậm.

*Ghi chú khi dựng:* cô chủ tiệm hoá trang lúc đầu tên là “cô Kim”, nhưng chuyện nhỏ `review` đã có **cô Kim chủ quán trà** trên phố Bạch Đằng. Để trẻ không nhầm hai người, cô chủ tiệm Sao Mai đổi tên thành **cô Yến** (`yen`, Mrs. Yen).

---

## 3. Bốn phòng (khu vui chơi)

Bản đồ: `td_games` ↔ (phải) `td_carousel` ↔ (dưới) `td_gate` ↔ (phải) `td_costume`.
Đường chạy của “cô gái”: gian ném lon → chạy qua phía sau đu quay → xuống cổng → ném áo vào thùng rác cạnh bụi cây → gửi túi ở tiệm Sao Mai.
Mỗi phòng dùng kiểu sàn/tường/xung quanh **do vụ này tự đăng ký** (`teddy_…`), nên không trùng nơi nào.

### `td_games` — Game Stalls / Dãy gian trò chơi (ngoài trời, phòng bắt đầu)
- Sàn `teddy_paving` (gạch đỏ lát đường đi, có viền cỏ) · xung quanh `teddy_park` (hàng rào xanh lá, tán cây, dây cờ đuôi nheo nhiều màu).
- Cửa: tường phải (19, 4) → `td_carousel` (tới 1, 4), nhãn “Carousel”.
- Đồ đạc:
  - `teddy_stall` — gian ném lon “THROW AND WIN!”: quầy gỗ sọc đỏ trắng, mái bạt, tháp lon và rổ bóng trên quầy. **Là một thứ bấm được** (`td_stall`), giữa tường trên (9.4, 1.7), 4.4 × 1.2.
  - `teddy_prizes` — kệ phần thưởng 3 tầng: hai tầng dưới đầy gấu nhỏ, tầng trên trống; ở giữa tầng giữa có một chỗ trống giữa các con gấu nhỏ. **Bấm được** (`td_shelf`), bên phải quầy (13.8, 1.5), 2.2 × 1.2.
  - `teddy_crane` — con hạc giấy trắng trên tầng giữa của kệ, vẽ riêng thành thing `td_paper` (13.9, 1.95, 0.24 × 0.4, chân kệ; hình con hạc vẽ cao lên đúng chỗ trống của tầng giữa), `when: ['!clue:td_crane']`: con hạc còn trên kệ khi bạn xem kệ và khi chị Thu Hà chụp ảnh, và biến mất khi bạn lấy nó ở cuối chương 1. Chỉ có `idle`: nar `Một con hạc giấy trắng nằm giữa đám gấu bông nhỏ trên kệ phần thưởng. Khoan cầm nó đi: cứ để nó yên trên kệ, xem kỹ cả kệ và gian hàng đã.` (đúng cả trước lẫn sau khi xem kệ).
  - `teddy_balloons` — xe bóng bay của bà Thoa (bóng nổi cao lên trên), góc trên bên phải (17.4, 2.0), 1.2 × 1.0.
  - `bench` — ghế đá, góc dưới bên trái (3.4, 5.8), 2.4 × 0.7 (Vy đứng ngay bên phải ghế (5.1, 5.95); người trong game không ngồi được, đứng trước ghế thì trông như đứng lẫn vào ghế).
  - `tree` (1.5, 1.6), `bush` (6.0, 7.3), `path` phẳng chạy ngang giữa phòng (10, 4.6, 18 × 1.2).
- Người: Dũng (6.0, 3.2) bên trái quầy · Đạt (8.6, 3.5, chỉ chương 1) trước quầy, cạnh anh Dũng · bà Thoa (17.0, 3.8) trước xe bóng bay · Vy (5.1, 5.95) đứng cạnh ghế đá · Lan (11.6, 5.6) giữa phòng · Phong (14.4, 5.8, chỉ chương 1).

### `td_carousel` — Carousel / Khu đu quay (ngoài trời)
- Sàn `teddy_rubber` (thảm cao su ô vuông nhiều màu) · xung quanh `teddy_park`.
- Cửa: tường trái (0, 4) → `td_games` (tới 18, 4); tường dưới (10, 8) → `td_gate` (tới 10, 1), nhãn “Park gate”.
- Đồ đạc:
  - `teddy_carousel` — đu quay ngựa gỗ, mái tròn sọc, giữa bên trái (7.6, 3.2), 4.6 × 2.6 (rắn, không đi xuyên).
  - `teddy_kiosk` — quầy kem sơn vàng, biển “ICE CREAM”, một móc treo chiếc mũ đỏ, góc trên bên phải (15.6, 1.5), 3.0 × 1.2.
  - `bench` (17.6, 6.9), `plant`/`bush` trang trí ở góc.
- Người: chị Chi (15.6, 3.0) trước quầy kem · Nam (12.6, 5.8) · bé Ti (3.4, 6.4) cạnh đu quay, góc dưới bên trái · Minh (7.0, 6.9) gần lối xuống cổng.

### `td_gate` — Park Gate / Cổng khu vui chơi (ngoài trời)
- Sàn `teddy_stone` (đá xám, cỏ mọc ở kẽ) · xung quanh `teddy_street` (hàng rào sắt của khu vui chơi, phố bên ngoài).
- Cửa: tường trên (10, 0) → `td_carousel` (tới 10, 7), nhãn “Carousel”; tường phải (19, 4) → `td_costume` (tới 1, 4), nhãn “Sao Mai Costumes”.
- Đồ đạc:
  - `teddy_arch` — cổng chính “FUN PARK” (trang trí), góc dưới bên trái (3.4, 7.2), 3 × 1.
  - `teddy_ticket` — chòi bán vé, góc trên bên trái (3.4, 1.6), 1.6 × 1.2.
  - `bush` (6.6, 1.4) và `bush` (15.0, 1.4) — **không đặt gì ở khoảng x 9–11 sát tường trên** (chỗ người chơi từ khu đu quay đi xuống).
  - `teddy_bin` — thùng rác xanh lá, ngay bên trái bụi cây bên phải. **Bấm được** (`td_bin`) (13.2, 1.7), 0.8 × 0.9.
  - `bench` — ghế đá gần cửa tiệm Sao Mai, góc dưới bên phải (15.6, 5.7), 2.4 × 0.7 (anh Đạt đứng ngay trước ghế).
- Người (chỉ chương 2): Phong (11.6, 3.0) bên trái thùng rác · chị Thu Hà (6.4, 4.0) bên trái, gần chòi vé · Đạt (13.7, 5.85) đứng ngay bên trái ghế đá.

### `td_costume` — Sao Mai Costumes / Tiệm đồ hoá trang Sao Mai (trong nhà)
- Sàn `teddy_boards` (ván gỗ sơn tím nhạt) · tường `teddy_curtain` (rèm nhung đỏ, viền vàng như sân khấu), màu tường `#7d2a3a`.
- Cửa: tường trái (0, 4) → `td_gate` (tới 18, 4).
- Đồ đạc:
  - `teddy_rack` ×2 — giá treo váy công chúa, áo siêu nhân: (3.4, 1.6), 2.6 × 1 và (3.4, 6.8), 2.5 × 1 (cái dưới màu khác; hơi khác cỡ để game vẽ riêng).
  - `counter` — quầy thu tiền (9.8, 2.0), 3.4 × 0.9.
  - `teddy_bag` — một cái túi vải to sau quầy (12.2, 1.5), 1 × 0.8 (chỉ trang trí, không thấy gì bên trong).
  - `teddy_wigs` — kệ đầu ma-nơ-canh đội tóc giả: vàng, xoăn đỏ, bạc…, **một đầu để trống** có thẻ. **Bấm được** (`td_wigs`) (14.8, 1.6), 2.4 × 0.9.
  - `teddy_mirror` — gương to trên tường (17.6, 0.5), phẳng.
  - `plant` (18.4, 7.3).
- Người: cô Yến (7.0, 3.4) bên trái quầy.

### Đồ đạc và kiểu mới vụ này tự vẽ (`art.js`)
Đồ: `teddy_stall`, `teddy_prizes`, `teddy_bigbear` (gấu to, đồ vật trong phim), `teddy_balloons`, `teddy_carousel`, `teddy_kiosk`, `teddy_bin`, `teddy_ticket`, `teddy_arch`, `teddy_rack`, `teddy_bag`, `teddy_wigs`, `teddy_mirror`.
Kiểu: sàn `teddy_paving`, `teddy_rubber`, `teddy_stone`, `teddy_boards`; xung quanh `teddy_park`, `teddy_street`; tường `teddy_curtain`.
Hình manh mối: `td_hair`, `td_crane`, `td_photo` (ảnh: quầy kem vàng, chị Chi đưa kem cho Lan, Phong cầm kem; phía sau đu quay một “cô gái” áo vàng mũ đỏ tóc dài đang chạy, thấy rõ đôi giày thể thao to màu xanh sọc trắng; góc ảnh ghi 10:15), `td_tshirt`, `td_receipt`, `td_trainers`.

---

## 4. Phim mở đầu (`C.opening`)

- room `td_games` · when `['Saturday, 10:15 a.m.', 'Thứ Bảy, 10 giờ 15 sáng']` · light 0 (sáng nắng).
- cast: `dung { x: 8.0, y: 3.0, dir: 'down' }` · `thoa { x: 17.6, y: 3.2, dir: 'left' }` (bà Thoa đứng trước xe bóng bay, thấy hết) · `vy { x: 5.1, y: 5.95, dir: 'left' }` (Vy ở ghế đá suốt buổi sáng, đúng như lời bà Thoa; phim không được cho thấy ghế đá trống) · `culprit { x: 18.5, y: 4.5, dir: 'left', hidden: true }` (bóng đen bình thường, không phải bóng dài).
- items: `bear { prop: 'teddy_bigbear', x: 13.8, y: 1.4, w: 0.56, h: 0.56, lift: 1.0 }` (nhỏ vừa đủ để tai gấu không bị thanh trên của phim che) (ngồi trên tầng cao nhất của kệ; y 1.4 để con gấu được vẽ sau, tức là ở trước, cái kệ).

| # | Bước | Chữ (EN / VI) |
|---|---|---|
| 1 | line | Saturday morning at the fun park. / Sáng thứ Bảy ở khu vui chơi. |
| 2 | line | The big teddy bear is the first prize. Nobody can win it! / Con gấu bông to là giải nhất. Chưa ai thắng được nó! |
| 3 | walk dung → (10.6, 3.2), 1.2 | |
| 4 | sfx `steps`; show culprit; walk culprit → (15.6, 3.6), 1.6 | |
| 5 | line | Someone is coming. Long hair… a red cap… / Có ai đó đang đi tới. Tóc dài… mũ lưỡi trai đỏ… |
| 6 | walk culprit → (13.8, 2.5), 1.4; take culprit bear | |
| 7 | line | Hey! Stop! That’s my bear! / Này! Đứng lại! Con gấu của tôi! |
| 8 | walk dung → (12.6, 2.9), 2.0 | |
| 9 | cùng lúc: sfx `thud`, shake 0.6, anh Dũng bị đẩy lùi → (11.6, 3.6) tốc độ 3; rồi face dung `down` | |
| 10 | line | A push! Dung falls. Ouch, his ankle! / Một cú xô! Anh Dũng ngã. Ôi, mắt cá chân của anh! |
| 11 | walk culprit → (16.5, 4.4), (18.6, 4.4), tốc độ 4.5 (rất nhanh) | |
| 12 | hide culprit; hide bear (con gấu đi theo tay “cô gái” ra khỏi cảnh) | |
| 13 | line | The “girl” runs away very, very fast… / “Cô gái” chạy đi rất, rất nhanh… |
| 14 | sfx `tense` | |
| 15 | line | Dung closes his eyes for a moment. Then he opens them. He is OK. / Anh Dũng ngất đi một lúc. Rồi anh mở mắt ra. Anh không sao. |
| 16 | wait 0.5; clear | |

Không câu nào chứa tên thủ phạm (kể cả chuỗi “dat”). Dài khoảng 30 giây.

---

## 5. Mở đầu (`C.intro`) — ở `td_games`

1. nar: Thứ Bảy. Nhóm bạn lớp 6A rủ nhau đi khu vui chơi: bạn, Lan, Minh và Nam (Nam mang theo máy ảnh). Phong lớp 6B nghe thấy, cũng đòi đi cùng.
2. say lan: **Tuan can’t come today. He’s helping at the bakery all day.** / Hôm nay anh Tuấn không đi được. Anh ấy phụ tiệm bánh cả ngày.
3. nar: Khoảng 10 giờ 15, cả nhóm đang ở khu đu quay: Lan và Phong mua kem, Nam chụp ảnh, bạn và Minh đứng xem đu quay. Bỗng có tiếng hét từ dãy gian trò chơi bên cạnh. Bạn quay lại, chỉ kịp thấy một vệt áo vàng, mũ đỏ chạy vụt qua sau đu quay. Minh lập tức đuổi theo. Bạn và Lan chạy về phía tiếng hét.
4. nar: Ở gian ném lon, anh Dũng nằm dưới đất, mắt nhắm. Anh bị ngất một lúc, rồi từ từ mở mắt. Cô y tá của khu vui chơi chạy tới băng chân cho anh.
5. say dung: **Ouch… my ankle! I’m OK, I’m OK. Don’t worry.** / Ui… mắt cá chân của anh! Anh không sao, không sao. Đừng lo.
6. vocab `ankle`
7. nar: Anh Dũng bị trẹo mắt cá chân nhưng không sao cả. Chân anh đã được băng gọn gàng.
8. say dung: **But look! The big teddy bear isn’t on the prize shelf!** / Nhưng nhìn kìa! Con gấu bông to không còn trên kệ phần thưởng!
9. vocab `teddy_bear`, `prize`
10. **mcq `td_missing`** (words: teddy_bear, prize)
    Q: Anh Dũng nói: “The big teddy bear isn’t on the prize shelf!” Chuyện gì đã xảy ra?
    - ✔ Con gấu bông to không còn trên kệ phần thưởng.
    - ✘ Anh Dũng muốn mua một con gấu bông to. — *Anh không nói “want” (muốn). “isn’t on the prize shelf” là không còn ở trên kệ phần thưởng.*
    - ✘ Con gấu bông to vẫn ở trên kệ phần thưởng. — *“isn’t” là KHÔNG: con gấu KHÔNG còn ở trên kệ nữa.*
11. say phong: **A case! This time, I’m first!** / Có vụ án! Lần này tớ sẽ là người đầu tiên!
12. say lan: **Phong, it isn’t a race. Dung is hurt.** / Phong, đây đâu phải cuộc thi chạy. Anh Dũng đang đau mà.
13. say lan: **Detective, talk to Dung first. He’s next to his stall.** / Thám tử, cậu hỏi anh Dũng trước đi. Anh ấy ở cạnh gian trò chơi của mình.
14. flag `intro`

---

## 6. Các thứ trong thế giới và các nhịp (beat)

Ký hiệu: **say** người: EN / VI · **nar** lời dẫn · **vocab** · **lesson** · **stmt** lời khai · **clue** manh mối · **doc** tài liệu · **flag**.

### 6.1. `td_games`

#### `td_dung` — npc `dung`, nhãn “Anh Dũng” (6.0, 3.2)
**Beat `dung_talk`** — when `['ch=1']`
1. say dung: **This is my stall. Please help me, detective.** / Đây là gian trò chơi của anh. Giúp anh với, thám tử.
2. vocab `stall`
3. **order `td_ask_look`** — Hỏi anh Dũng: “Cô ấy trông như thế nào ạ?” → **What does she look like?**
4. say dung: **She’s a girl. She has long black hair. She’s wearing a red cap.** / Đó là một cô gái. Cô ấy có mái tóc dài màu đen. Cô ấy đội một chiếc mũ lưỡi trai đỏ.
5. vocab `long_hair`
6. lesson `looks`
7. say dung: **She takes the bear. I hold her arm, and she pushes me. I fall… and then I don’t know.** / Cô ấy lấy con gấu. Anh nắm tay cô ấy lại, thế là cô ấy xô anh. Anh ngã… rồi sau đó anh không biết gì nữa.
8. vocab `push`
9. nar: Anh Dũng ngã xuống đất và ngất đi một lúc. Bây giờ anh đã tỉnh hẳn, chỉ còn đau chân.
10. **mcq nghe `td_push`** — listen: *I hold her arm, and she pushes me.* (speaker dung; words: push, ankle)
    Q: Nghe anh Dũng kể. Chuyện gì đã xảy ra với anh?
    - ✔ Cô gái xô anh. Anh ngã và bị đau mắt cá chân.
    - ✘ Cô gái giúp anh đứng dậy. — *“push” là xô, đẩy, không phải giúp đỡ.*
    - ✘ Anh Dũng xô cô gái. — *Ngược rồi. Anh Dũng nắm tay cô gái (“I hold her arm”), còn cô gái xô anh (“she pushes me”).*
11. say dung: **That bear is the first prize. Nobody wins it. It’s very difficult!** / Con gấu đó là giải nhất. Chưa ai thắng được nó. Khó lắm!
12. say dung: **Please find my bear, detective.** / Thám tử, tìm giúp anh con gấu nhé.
13. nar: Bà bán bóng bay đứng gần đó chắc đã thấy hết mọi chuyện. Còn trên quầy ném lon hình như có thứ gì đó…

idle: say dung: **My ankle is OK now. Thank you, detective.** / Chân anh đỡ rồi. Cảm ơn em, thám tử.

#### `td_stall` — prop `teddy_stall`, nhãn “Quầy ném lon” (9.4, 1.7, 4.4 × 1.2)
**Beat `stall_look`** — when `['ch=1', 'beat:dung_talk']`
1. nar: Quầy ném lon sơn sọc đỏ trắng. Trên quầy có một tháp lon và một rổ bóng. Trên mái bạt treo tấm biển.
2. doc `td_sign`
3. nar: Cạnh tháp lon có mấy sợi tóc dài màu đen.
4. say me: **There are some long black hairs on the counter.** / Có mấy sợi tóc dài màu đen ở trên quầy.
5. nar: Bạn nhặt một sợi lên xem. Sợi tóc bóng loáng và cứng như sợi nhựa, không mềm như tóc thật.
6. say dung: **My hair is short. They aren’t my hairs.** / Tóc anh ngắn mà. Đó không phải tóc của anh.
7. **mcq `td_q_hair`** (words: stall, long_hair)
    Q: Sợi tóc dài, bóng loáng và cứng như nhựa. Điều đó cho thám tử biết gì?
    - ✔ It isn’t real hair.
    - ✘ It’s Dung’s hair. — *Anh Dũng tóc ngắn (“My hair is short”). Sợi tóc này thì dài.*
    - ✘ It’s a cat’s hair. — *Lông mèo ngắn và mềm. Sợi này dài, bóng và cứng như nhựa: không phải tóc thật.*
8. clue `td_hair`

idle: nar: Quầy ném lon của anh Dũng. Tháp lon vẫn đứng nguyên, chưa ai ném đổ hết được.

#### `td_shelf` — prop `teddy_prizes`, nhãn “Kệ phần thưởng” (13.8, 1.5, 2.2 × 1.3)
**Beat `shelf_look`** — when `['ch=1', 'beat:dung_talk']`
1. nar: Kệ phần thưởng có ba tầng. Hai tầng dưới đầy gấu bông nhỏ. Tầng trên cùng, chỗ con gấu to, giờ trống trơn.
2. nar: Giữa đám gấu nhỏ có một con hạc gấp bằng giấy trắng. Trên cánh hạc có một chữ viết bằng mực xanh.
3. say me: **A paper crane! There is a word on it: THE.** / Một con hạc giấy! Trên đó có một chữ: THE.
4. say lan: **Another paper crane! Like the crane at my house!** / Lại một con hạc giấy! Giống con hạc ở nhà tớ!
5. **mcq `td_q_crane`** (words: prize, teddy_bear)
    Q: Where is the paper crane?
    - ✔ It’s on the prize shelf, between the small teddy bears.
    - ✘ It’s under the counter. — *Con hạc không ở dưới quầy (under the counter). Nó nằm trên kệ phần thưởng, giữa các con gấu nhỏ.*
    - ✘ It’s in Dung’s hand. — *Anh Dũng không cầm con hạc. Nó nằm trên kệ phần thưởng, giữa các con gấu nhỏ.*
6. nar: SAVE… rồi THE… Ai đã đặt con hạc ở đây, và từ lúc nào? Không ai để ý cả. Bạn nhớ kỹ chỗ con hạc nằm, và để nó yên trên kệ cho tới khi xem xét xong gian hàng. (Con hạc đã nằm trên kệ từ trước, phim mở đầu cũng thấy nó.)
7. (Chưa có clue: con hạc còn nằm trên kệ. Bạn chỉ lấy nó, và clue `td_crane` mới vào sổ tay, ở cuối chương 1, sau khi chị Thu Hà chụp ảnh.)

idle: nar: Kệ phần thưởng. Tầng trên cùng vẫn trống trơn.

#### `td_thoa` — npc `thoa`, nhãn “Bà Thoa bán bóng bay” (17.0, 3.8)
**Beat `thoa_talk`** — when `['ch=1', 'beat:dung_talk']`
1. say thoa: **Hello, children. I’m Mrs. Thoa. I sell balloons here every day.** / Chào các cháu. Bà là bà Thoa. Ngày nào bà cũng bán bóng bay ở đây.
2. say me: **Mrs. Thoa, you’re a witness. What does the girl look like?** / Bà Thoa ơi, bà là nhân chứng. Cô gái ấy trông như thế nào ạ?
3. vocab `witness`
4. say thoa: **She’s tall. She has long black hair. She’s wearing a red cap and a yellow T-shirt. She isn’t wearing glasses.** / Cô ấy cao. Cô ấy có mái tóc dài màu đen. Cô ấy đội mũ lưỡi trai đỏ và mặc áo phông vàng. Cô ấy không đeo kính.
5. vocab `tall`, `cap`, `t_shirt`
6. stmt `thoa_girl`
7. lesson `cont`
8. **mcq nghe `td_thoa_shirt`** — listen: *She’s wearing a red cap and a yellow T-shirt.* (speaker thoa; words: t_shirt, cap, witness)
    Q: Nghe bà Thoa tả. Cô gái mặc áo phông màu gì?
    - ✔ Màu vàng (yellow).
    - ✘ Màu đỏ (red). — *Màu đỏ là cái mũ (a red cap). Áo phông thì màu vàng: a yellow T-shirt.*
    - ✘ Màu trắng (white). — *Bà Thoa nói “a yellow T-shirt”: áo phông màu vàng.*
9. **fill `td_fill_is`** — `She ___ wearing a red cap.` · đáp án `is` · lựa chọn is / are / am (words: cap)
    why: *“She” (cô ấy) đi với “is”: She is wearing… “are” đi với you, we, they; “am” chỉ đi với I.*
10. say thoa: **She runs to the carousel, very fast.** / Cô ấy chạy về phía đu quay, nhanh lắm.
11. say phong: **Long hair! Look, that girl on the bench has long hair! It’s her!** / Tóc dài! Nhìn kìa, bạn nữ ở ghế đá kia tóc dài kìa! Chính là bạn ấy!
12. say thoa: **No, no. That girl is on the bench all morning. She’s folding paper. She’s a quiet girl.** / Không, không. Cô bé ấy ngồi ở ghế đá cả buổi sáng. Cô bé đang gấp giấy. Một cô bé rất ít nói.
13. stmt `thoa_vy`
14. say phong: **Oh…** / Ơ…

idle: say thoa: **Do you want a balloon? A red one or a yellow one?** / Cháu có muốn một quả bóng bay không? Quả đỏ hay quả vàng?

#### `td_vy` — npc `vy`, nhãn “Bạn nữ ở ghế đá” (5.1, 5.95, đứng ngay bên phải ghế)
**Beat `vy_talk`** — when `['ch=1', 'beat:thoa_talk']`
1. nar: Bạn nữ ở ghế đá nhỏ người, tóc dài buông qua vai, mặc áo xanh ngọc, đeo ba lô hồng, đi đôi giày hồng nhỏ. Bạn ấy không đội mũ. Trên tay là một xấp giấy trắng và mấy hình gấp dở.
2. say me: **Hi! What’s your name?** / Chào bạn! Bạn tên là gì?
3. say vy: **…Vy. I’m in 6B.** / …Vy. Tớ học lớp 6B.
4. say phong: **Vy? She’s in my class. She’s very shy. She never talks in class!** / Vy à? Bạn ấy học lớp tớ đấy. Bạn ấy nhút nhát lắm. Trong lớp chẳng bao giờ nói câu nào!
5. vocab `shy`
6. lesson `character`
7. say vy: **I’m folding paper. I like it.** / Tớ đang gấp giấy. Tớ thích gấp giấy.
8. say me: **Are you here all morning?** / Bạn ở đây cả buổi sáng à?
9. say vy: **Yes.** / Ừ.
10. vocab `short`
11. **mcq `td_vy_short`** (words: tall, short)
    Q: Nhìn Vy và nhớ lại lời bà Thoa. Điều gì cho thấy Vy KHÔNG phải cô gái kia?
    - ✔ Vy is short. The girl is tall.
    - ✘ Vy has short hair. — *Vy có tóc dài (long hair) giống cô gái kia. Điểm khác là Vy thấp (short), còn cô gái thì cao (tall).*
    - ✘ Vy is wearing a red cap. — *Vy không đội mũ. Và Vy thấp (short), còn cô gái thì cao (tall).*
12. **write `td_w_vy`** — Ghi vào sổ tay. Viết câu: “Vy không đội mũ lưỡi trai.” (words: cap)
    model: **Vy isn’t wearing a cap.**
    accepted:
    - `{Vy|She} {is not|isn’t} wearing a {|red }cap{| today}.`
    - `{Vy|She}’s not wearing a {|red }cap{| today}.`
    - `{Vy|She} {does not|doesn’t} {have|wear} a {|red }cap.`
    - `{Vy|She} has no {|red }cap.`
13. say phong: **OK, OK. It isn’t Vy.** / Thôi được, thôi được. Không phải Vy.

idle: nar: Vy cúi đầu gấp giấy, mấy ngón tay thoăn thoắt. Bạn ấy chỉ mỉm cười, không nói gì.

#### `td_dat1` — npc `dat`, nhãn “Anh áo xám” (8.6, 3.5), thing when `['ch=1']`
**Beat `dat_talk`** — when `['ch=1', 'beat:dung_talk']`
1. nar: Một anh cao, tóc ngắn, mặc áo phông xám đang đưa chai nước cho anh Dũng. Áo anh ướt mồ hôi, anh thở hơi gấp.
2. say dat: **Here’s some water, Dung. Are you OK?** / Nước đây anh Dũng. Anh có sao không?
3. say dung: **Thank you, Dat. You’re very kind.** / Cảm ơn em, Đạt. Em tốt bụng quá.
4. vocab `kind`
5. say dung: **Dat plays my game every day. But he never wins.** / Ngày nào Đạt cũng chơi trò của anh. Nhưng chưa thắng lần nào.
6. say dat: **I want the big bear. It’s for my little sister, Ngan. She’s ill.** / Anh muốn có con gấu to. Để tặng em gái anh, bé Ngân. Em ấy đang ốm.
7. **mcq `td_dat_kind`** (words: kind)
    Q: Anh Đạt mang nước đến cho anh Dũng. Anh Dũng nói: “You’re very kind.” Từ “kind” nghĩa là gì?
    - ✔ tốt bụng
    - ✘ nhút nhát — *“nhút nhát” là “shy”. “kind” là tốt bụng.*
    - ✘ tự tin — *“tự tin” là “confident”. “kind” là tốt bụng.*
8. say dat: **I don’t see the girl. I’m at the ice-cream kiosk then. I’m buying an ice cream.** / Anh không thấy cô gái đó. Lúc đó anh ở quầy kem. Anh đang mua kem.
9. stmt `dat_kiosk`
10. say phong: **The thief is a girl. Dat is a boy. Easy! Next!** / Kẻ trộm là con gái. Anh Đạt là con trai. Dễ ợt! Người tiếp theo!
11. nar: Anh Đạt cúi đầu, không nói gì thêm.

idle: say dat: **Poor Dung. His ankle…** / Tội anh Dũng. Cái chân của anh ấy…

#### `td_lan` — npc `lan`, nhãn “Lan” (11.6, 5.2)
idle: say lan: **The carousel is next to the game stalls. Minh, Nam and a little boy are there.** / Khu đu quay ở ngay cạnh dãy gian trò chơi. Minh, Nam và một cậu bé đang ở đó.

#### `td_phong1` — npc `phong`, nhãn “Phong” (14.4, 5.8), thing when `['ch=1']`
idle: say phong: **I’m a very fast detective, you know!** / Tớ là thám tử rất nhanh nhạy đấy, biết chưa!

### 6.2. `td_carousel`

#### `td_ti` — npc `ti`, nhãn “Bé Ti” (3.4, 6.4)
**Beat `ti_talk`** — when `['ch=1', 'beat:dung_talk']`
1. nar: Một cậu bé khoảng sáu tuổi đứng cạnh đu quay, tay cầm que kem, mắt tròn xoe.
2. say ti: **I’m Ti. I’m six. The girl runs past me! Very fast!** / Em là Ti. Em sáu tuổi. Chị ấy chạy vụt qua em! Nhanh lắm!
2b. say ti: **She has long hair. She’s wearing a yellow T-shirt.** / Chị ấy tóc dài. Chị ấy mặc áo phông vàng.
3. say ti: **I’m small, so I look at her shoes. Her shoes are very big! Blue trainers with white lines. Like my dad’s shoes!** / Em nhỏ nên em nhìn xuống giày. Giày của chị ấy to lắm! Giày thể thao màu xanh có sọc trắng. Giống giày của bố em!
4. vocab `trainers`
5. stmt `ti_shoes`
6. **mcq nghe `td_ti_shoes`** — listen: *Her shoes are very big. Blue trainers with white lines.* (speaker ti; words: trainers)
    Q: Nghe bé Ti kể. Giày của cô gái trông thế nào?
    - ✔ Giày thể thao rất to, màu xanh, có sọc trắng.
    - ✘ Giày nhỏ màu hồng. — *Bé Ti nói “very big” (rất to) và “blue” (màu xanh dương).*
    - ✘ Dép xăng-đan màu trắng. — *Bé Ti nói “trainers”: giày thể thao, màu xanh có sọc trắng (blue with white lines).*
7. say phong: **Big shoes? Maybe she has big feet. Girls can have big feet too!** / Giày to á? Có khi chân chị ấy to. Con gái cũng có thể chân to mà!
8. say me: **That’s true. But let’s remember it.** / Đúng vậy. Nhưng mình cứ ghi nhớ điều này đã.

idle: say ti: **My ice cream is very good!** / Kem của em ngon lắm!

#### `td_minh` — npc `minh`, nhãn “Minh” (7.0, 6.9)
**Beat `minh_talk`** — when `['ch=1', 'beat:dung_talk']`
1. nar: Minh đứng ở lối xuống cổng, mồ hôi nhễ nhại, thở hổn hển.
2. say minh: **I run after her. I’m a fast runner, but I can’t catch her!** / Tớ đuổi theo chị ấy. Tớ chạy nhanh lắm, thế mà không đuổi kịp!
3. say minh: **She runs very, very fast. She’s tall, and she has long black hair and a red cap. No glasses.** / Chị ấy chạy rất, rất nhanh. Chị ấy cao, tóc dài màu đen, đội mũ đỏ. Không đeo kính.
4. stmt `minh_fast`
5. **mcq nghe `td_minh_fast`** — listen: *She runs very, very fast. I can’t catch her.* (speaker minh)
    Q: Nghe Minh nói. Minh nói gì về cô gái?
    - ✔ Cô ấy chạy rất, rất nhanh. Minh không đuổi kịp.
    - ✘ Cô ấy chạy chậm. Minh bắt được cô ấy. — *“very fast” là rất nhanh. “I can’t catch her” là tớ không bắt kịp cô ấy.*
    - ✘ Cô ấy đi bộ cùng Minh ra cổng. — *Minh đuổi theo nhưng không bắt kịp (“I can’t catch her”).*
6. say minh: **She runs to the park gate. Then I can’t see her.** / Chị ấy chạy xuống cổng khu vui chơi. Rồi tớ không thấy chị ấy đâu nữa.
7. say minh: **I always win at Sports Day. But not today!** / Ngày hội thể thao nào tớ cũng thắng. Thế mà hôm nay thua!

idle: say minh: **That girl is a very fast runner!** / Chị ấy chạy nhanh thật!

#### `td_chi` — npc `chi`, nhãn “Chị bán kem” (15.6, 3.0)
**Beat `chi_talk`** — when `['ch=1', 'beat:thoa_talk']`
1. nar: Quầy kem sơn màu vàng tươi. Một chị cao, tóc dài đen, mặc áo phông vàng in chữ ICE CREAM đang bán kem. Trên cái móc cạnh quầy treo một chiếc mũ lưỡi trai đỏ. Chị đi đôi dép xăng-đan trắng nhỏ.
2. say phong: **Tall! Long black hair! A yellow T-shirt! And a red cap! It’s her! I’m sure!** / Cao! Tóc dài màu đen! Áo phông vàng! Lại có mũ đỏ nữa! Chính là chị ấy! Tớ chắc chắn!
3. vocab `confident`
4. **mcq `td_phong_conf`** (words: confident)
    Q: Phong chưa hỏi câu nào đã nói ngay: “It’s her! I’m sure!” Phong là người thế nào?
    - ✔ confident (tự tin)
    - ✘ shy (nhút nhát) — *Người nhút nhát thì ít nói. Phong nói to, nói chắc nịch: bạn ấy rất tự tin (confident), có khi tự tin quá!*
    - ✘ quiet (ít nói) — *Phong nói rất nhiều! Bạn ấy nói chắc nịch, chưa cần hỏi: đó là tự tin (confident).*
5. say chi: **Me? I’m Chi. I sell ice cream here. This yellow T-shirt is my uniform.** / Chị á? Chị là Chi. Chị bán kem ở đây. Áo phông vàng này là đồng phục của chị.
6. say chi: **I’m in my kiosk all morning. I never leave it.** / Cả buổi sáng chị ở trong quầy. Chị không bao giờ rời quầy.
7. stmt `chi_kiosk`
8. say chi: **Your friend with the camera takes photos here all morning. Look at his photos!** / Bạn đeo máy ảnh của các em chụp ảnh ở đây cả buổi sáng. Xem ảnh của bạn ấy đi!

idle: say chi: **Ice cream! Ice cream! Ten thousand dong!** / Kem đây! Kem đây! Mười nghìn đồng!

#### `td_nam` — npc `nam`, nhãn “Nam” (12.6, 5.8)
**Beat `nam_talk`** — when `['ch=1', 'beat:chi_talk']`
1. say nam: **Hi, detective. I wear glasses, and I love my camera!** / Chào thám tử. Tớ đeo kính, và tớ mê cái máy ảnh của tớ!
2. vocab `glasses`
3. say nam: **My camera always shows the time. Look, this photo is from 10:15.** / Máy ảnh của tớ luôn ghi giờ. Xem này, bức ảnh này chụp lúc 10:15.
4. **mcq ảnh `td_q_photo`** — art: `td_photo` (words: cap)
    Q: Nhìn kỹ bức ảnh Nam chụp lúc 10:15. Câu nào đúng?
    - ✔ Chi is in her kiosk. She’s giving an ice cream to Lan.
    - ✘ Chi is running behind the carousel. — *Người chạy sau đu quay là “cô gái” đội mũ đỏ. Chị Chi đang đứng trong quầy kem, đưa kem cho Lan.*
    - ✘ Chi is wearing a red cap. — *Trong ảnh, mũ đỏ của chị Chi vẫn treo trên móc. Chị không đội mũ.*
5. say me: **Look! Behind the carousel, a girl in a red cap is running. And Chi is in her kiosk!** / Nhìn này! Sau đu quay có một cô gái đội mũ đỏ đang chạy. Còn chị Chi thì đang ở trong quầy kem!
6. **fill `td_fill_run`** — `The girl ___ running behind the carousel.` · đáp án `is` · lựa chọn is / are / do
    why: *“The girl” là một người (số ít) nên dùng “is”: The girl is running. Không dùng “do” với động từ thêm -ing.*
7. clue `td_photo`
8. say phong: **Two girls in yellow T-shirts? … Hmm. OK. It isn’t Chi.** / Hai cô gái áo vàng á? … Hừm. Thôi được. Không phải chị Chi.

idle: say nam: **I have a lot of photos of the fun park today.** / Hôm nay tớ chụp được nhiều ảnh khu vui chơi lắm.

### 6.3. `td_gate` (chỉ chương 2)

#### `td_bin` — prop `teddy_bin`, nhãn “Thùng rác” (13.2, 1.7, 0.8 × 0.9)
**Beat `bin_look`** — when `['ch>=2']`
1. say phong: **Detective! Look! There’s something yellow in the bin!** / Thám tử! Nhìn kìa! Có cái gì màu vàng trong thùng rác!
2. nar: Trong thùng rác cạnh bụi cây có một chiếc áo phông vàng bị nhét vội.
3. say phong: **A yellow T-shirt! It’s very big. Look: size L.** / Một cái áo phông vàng! To lắm. Nhìn này: cỡ L.
4. **mcq `td_q_tshirt`** (words: t_shirt, tall)
    Q: Chiếc áo phông vàng cỡ L, rất to. Điều đó cho biết gì?
    - ✔ It’s for a tall person.
    - ✘ It’s Ti’s T-shirt. — *Bé Ti mới sáu tuổi, nhỏ xíu. Áo cỡ L là áo của người cao lớn.*
    - ✘ It’s Vy’s T-shirt. — *Vy nhỏ người, và Vy đang mặc áo xanh ngọc. Áo cỡ L là áo của người cao lớn.*
5. clue `td_tshirt`
6. nar: Dưới chiếc áo có một tờ giấy nhỏ gấp đôi: một tờ hoá đơn.
7. vocab `receipt`
8. doc `td_receipt`
9. **read `td_read_receipt`** — doc `td_receipt` (words: receipt, wig)
    - `td_rc1` What is on the receipt?
      - ✔ a long black wig and a red cap
      - ✘ a big teddy bear — *Hoá đơn không có gấu bông. Trên đó ghi “1 long black wig” (một bộ tóc giả dài màu đen) và “1 red cap”.*
      - ✘ a yellow T-shirt — *Áo vàng nằm trong thùng rác, nhưng hoá đơn ghi tóc giả dài màu đen và mũ đỏ.*
    - `td_rc2` What time is on the receipt?
      - ✔ 9:30 a.m.
      - ✘ 10:15 a.m. — *10:15 là lúc anh Dũng bị xô ngã. Hoá đơn ghi 9:30 a.m.*
      - ✘ 5:00 p.m. — *5:00 p.m. là giờ phải mang đồ trả lại (bring them back before 5:00 p.m.). Hoá đơn ghi 9:30 a.m.*
    - `td_rc3` Is there a name on the receipt?
      - ✔ No, there isn’t.
      - ✘ Yes, there is. — *Nhìn lại tờ hoá đơn: không có dòng nào ghi tên. Phải tìm thêm manh mối khác.*
10. clue `td_receipt`
11. say phong: **A long wig! Your idea is right, detective. The “girl” is in a wig!** / Tóc giả dài! Cậu nghĩ đúng rồi, thám tử. “Cô gái” đội tóc giả!
12. say phong: **Sao Mai Costumes… That shop is next to the gate!** / Tiệm Sao Mai… Cái tiệm ấy ở ngay cạnh cổng!

idle: nar: Một thùng rác màu xanh lá cạnh bụi cây. Ruồi bay vo ve quanh mấy que kem.
*(Idle luôn hiện được cả ở chương 1, nên không nói gì về cái áo.)*

#### `td_phong2` — npc `phong`, nhãn “Phong” (11.6, 3.0), thing when `['ch>=2']`
**Beat `phong_time`** — when `['ch>=2', 'flag:dat_lie']`
1. say phong: **Wait, detective. Let’s put the morning in order. Together!** / Khoan đã, thám tử. Mình cùng xếp lại các việc buổi sáng theo thứ tự nhé. Cùng nhau!
2. **timeline `td_time`**
    - `9:30` — A tall boy rents a long black wig and a red cap.
    - `10:15` — A “girl” in a red cap takes the big teddy bear.
    - `10:30` — Thu Ha is at the fun park with her camera.
    - `12:00` — The tall boy is coming back for his bag.
    *(Sổ tay có giờ cho cả bốn: hoá đơn 9:30, ảnh của Nam 10:15, lời chị Thu Hà 10:30, lời cô Yến twelve o’clock.)*
3. say phong: **A boy with short hair, in a long wig… and he’s coming back at twelve!** / Một cậu tóc ngắn đội tóc giả dài… và cậu ta sẽ quay lại lúc mười hai giờ!
4. say me: **Let’s call everybody, Phong. We’re a good team.** / Mình gọi mọi người đi, Phong. Tụi mình là một đội giỏi đấy.
5. flag `timeline`

idle: say phong: **Don’t tell everybody, but… your ideas are good.** / Đừng kể với ai nhé, nhưng… ý của cậu hay đấy.

#### `td_thuha` — npc `thuha`, nhãn “Chị Thu Hà” (6.4, 4.0), thing when `['ch>=2']`
**Beat `thuha_talk`** — when `['ch>=2']`
1. say thuha: **Hi again! I’m writing a story about the fun park. What’s happening, detective?** / Lại gặp em rồi! Chị đang viết bài về khu vui chơi. Có chuyện gì thế, thám tử?
2. **order `td_order_wig`** — Kể với chị Thu Hà. Xếp thành câu: “Có người đang đội tóc giả.” → **Someone is wearing a wig.** (words: wig)
3. say thuha: **A wig! Very clever. The costume shop is right there. Ask Mrs. Yen.** / Tóc giả! Thông minh đấy. Tiệm đồ hoá trang ở ngay kia. Hỏi cô Yến xem.
4. say phong: **Thu Ha, how do you know about the bear? You’re here very fast!** / Chị Thu Hà, sao chị biết chuyện con gấu? Chị đến nhanh quá!
5. say thuha: **A good reporter always hears the news first!** / Phóng viên giỏi thì luôn nghe tin đầu tiên mà!
6. nar: Chị cười, rồi giơ máy ảnh lên chụp cổng khu vui chơi. Phong ghé tai bạn thì thầm.
7. say phong: **Strange… very strange.** / Lạ thật… lạ thật đấy.

idle: say thuha: **People in Hai Duong love this old fun park.** / Người Hải Dương ai cũng quý khu vui chơi cũ này.

#### `td_dat2` — npc `dat`, nhãn “Anh Đạt” (13.7, 5.85), thing when `['ch>=2']`
**Beat `dat_shoes`** — when `['ch>=2', 'stmt:yen_boy']`
1. nar: Anh Đạt đứng cạnh ghế đá gần cửa tiệm Sao Mai, cứ nhìn đồng hồ mãi.
2. say dat: **Oh… hi again. I’m waiting for my friend.** / Ồ… lại là em à. Anh đang đợi bạn.
3. nar: Bạn nhìn xuống chân anh Đạt.
4. **mcq `td_dat_shoes`** (words: trainers)
    Q: Nhìn chân anh Đạt. Anh ấy đang đi giày gì?
    - ✔ He’s wearing big blue trainers with white lines.
    - ✘ He’s wearing small white sandals. — *Dép xăng-đan trắng nhỏ là của chị Chi. Anh Đạt đi giày thể thao to màu xanh, sọc trắng.*
    - ✘ He isn’t wearing shoes. — *Anh Đạt có đi giày: giày thể thao to màu xanh, sọc trắng (big blue trainers with white lines).*
5. clue `td_trainers`
6. say phong: **Big blue trainers with white lines… Like Ti’s words! Like Nam’s photo!** / Giày thể thao to màu xanh sọc trắng… Giống lời bé Ti! Giống trong ảnh của Nam!
7. **contra `td_contra_dat`**
    q: Một lời khai không đúng sự thật. Chọn lời khai đó và chứng cứ bác bỏ nó.
    stmts: `chi_kiosk`, `thoa_vy`, `dat_kiosk` · evid: `td_photo`, `td_receipt`, `td_hair`, `td_tshirt`
    stmt: `dat_kiosk` · ev: `td_photo`
    why: *Anh Đạt nói lúc đó anh ở quầy kem, đang mua kem. Nhưng trong ảnh Nam chụp lúc 10:15, ở quầy kem chỉ có chị Chi, Lan và Phong. Không có anh Đạt!*
8. say dat: **I… I…** / Anh… anh…
9. nar: Anh Đạt đỏ mặt, cúi gằm xuống, hai tay nắm chặt.
10. flag `dat_lie`

idle: say dat: **Please… wait. I can tell you everything.** / Khoan… đợi đã. Anh sẽ kể hết.

### 6.4. `td_costume`

#### `td_yen` — npc `yen`, nhãn “Cô Yến” (7.0, 3.4)
**Beat `yen_talk`** — when `['ch>=2', 'clue:td_receipt']`
1. say yen: **Welcome to Sao Mai Costumes! Princess dresses, superhero clothes, wigs…** / Chào mừng đến tiệm Sao Mai! Váy công chúa, đồ siêu nhân, tóc giả…
2. say me: **Is this your receipt, Mrs. Yen?** / Đây có phải hoá đơn của tiệm cô không ạ?
3. say yen: **Yes, it is. A long black wig and a red cap. A boy rents them at 9:30.** / Đúng rồi. Một bộ tóc giả dài màu đen và một mũ đỏ. Một cậu con trai thuê lúc 9 giờ 30.
4. **order `td_ask_yen`** — Hỏi cô Yến: “Cậu ấy trông như thế nào ạ?” → **What does he look like?**
5. say yen: **He’s tall. He has short black hair. He’s wearing big blue trainers.** / Cậu ấy cao. Tóc ngắn màu đen. Đi đôi giày thể thao to màu xanh.
6. **mcq nghe `td_yen_boy`** — listen: *He’s tall. He has short black hair.* (speaker yen; words: tall, short)
    Q: Nghe cô Yến tả. Người thuê tóc giả trông thế nào?
    - ✔ Một cậu con trai cao, tóc ngắn màu đen.
    - ✘ Một cô gái thấp, tóc dài. — *Cô Yến nói “He” (cậu ấy, con trai), “tall” (cao), “short black hair” (tóc ngắn màu đen).*
    - ✘ Một người đàn ông đeo kính. — *Cô Yến không nói gì về kính. Cô nói: cao (tall), tóc ngắn màu đen (short black hair).*
7. say yen: **His big bag is here, behind my counter. He’s coming back for it at twelve o’clock.** / Cái túi to của cậu ấy đang ở đây, sau quầy của cô. Mười hai giờ cậu ấy sẽ quay lại lấy.
8. stmt `yen_boy`
9. say me: **A boy with short hair… in a long wig!** / Một cậu con trai tóc ngắn… đội tóc giả dài!
10. say phong: **So the “girl” is a boy!** / Vậy “cô gái” là con trai!

idle: say yen: **Do you want a superhero costume, detective?** / Thám tử có muốn thuê bộ đồ siêu nhân không?

#### `td_wigs` — prop `teddy_wigs`, nhãn “Kệ tóc giả” (14.8, 1.6, 2.4 × 0.9)
**Beat `wigs_look`** — when `['ch>=2', 'beat:yen_talk']`
1. nar: Trên kệ có năm cái đầu ma-nơ-canh đội tóc giả: tóc vàng, tóc xoăn đỏ, tóc bạc, tóc ngắn nâu… Một cái đầu để trống. Tấm thẻ bên dưới ghi: LONG BLACK WIG — NOT HERE TODAY.
2. say me: **The long black wig isn’t here today.** / Hôm nay bộ tóc giả dài màu đen không có ở đây.
3. **write `td_w_wig`** — Bạn đã đoán ra mẹo của kẻ gian. Viết câu: “Cậu ấy đang đội một bộ tóc giả dài.” (words: wig)
    model: **He is wearing a long wig.**
    accepted:
    - `{He|The boy|Dat|The thief}{ is|’s} wearing a long {|black }wig{| today}.`
    - `{He|The boy}{ is|’s} wearing a {|black }wig{| today}.` *(không bắt buộc chữ long)*

idle: nar: Kệ tóc giả của tiệm Sao Mai. Một cái đầu ma-nơ-canh vẫn để trống.

---

## 7. Lời khai (`C.statements`)

| Mã | Ai | EN | VI |
|---|---|---|---|
| `thoa_girl` | thoa | She’s tall. She has long black hair. She’s wearing a red cap and a yellow T-shirt. She isn’t wearing glasses. | Cô ấy cao, tóc dài màu đen, đội mũ đỏ, mặc áo phông vàng. Không đeo kính. |
| `thoa_vy` | thoa | That girl is on the bench all morning. She’s folding paper. | Cô bé ấy ngồi ở ghế đá cả buổi sáng. Cô bé đang gấp giấy. |
| `ti_shoes` | ti | Her shoes are very big: blue trainers with white lines. Like my dad’s shoes! | Giày của chị ấy rất to: giày thể thao màu xanh có sọc trắng. Giống giày của bố em! |
| `minh_fast` | minh | She runs very, very fast. I can’t catch her. | Chị ấy chạy rất, rất nhanh. Tớ không đuổi kịp. |
| `dat_kiosk` | dat | I’m at the ice-cream kiosk then. I’m buying an ice cream. | Lúc đó anh ở quầy kem. Anh đang mua kem. |
| `chi_kiosk` | chi | I’m in my kiosk all morning. I never leave it. | Cả buổi sáng chị ở trong quầy kem. Chị không bao giờ rời quầy. |
| `yen_boy` | yen | A tall boy with short black hair rents the wig and the cap. He’s wearing big blue trainers. He’s coming back for his bag at twelve o’clock. | Một cậu con trai cao, tóc ngắn màu đen thuê bộ tóc giả và cái mũ. Cậu ấy đi giày thể thao to màu xanh. 12 giờ cậu ấy sẽ quay lại lấy túi. |
| `thuha_time` | thuha | It’s 10:30. I’m here for a story about the fun park. | Bây giờ là 10:30. Chị đến để viết bài về khu vui chơi. |

---

## 8. Manh mối (`C.clues`) — 6 cái

| Mã | en / vi | desc (EN) | descVi | where | Tìm ở |
|---|---|---|---|---|---|
| `td_hair` | long black hairs / mấy sợi tóc dài màu đen | There are three long black hairs on the counter of the game stall. They are very shiny and hard. They are not real hair. | Có ba sợi tóc dài màu đen trên quầy ném lon. Chúng rất bóng và cứng. Đó không phải tóc thật. | Game Stalls | `stall_look` |
| `td_crane` | paper crane / con hạc giấy | A white paper crane on the prize shelf, between the small teddy bears. There is a word on it in blue: THE. | Một con hạc giấy trắng trên kệ phần thưởng, giữa các con gấu nhỏ. Trên đó có một chữ viết bằng mực xanh: THE. | Game Stalls | `shelf_look` |
| `td_photo` | Nam’s photo / bức ảnh của Nam | Nam’s photo, 10:15 a.m. Chi is in her kiosk. She is giving an ice cream to Lan. Phong is holding an ice cream too. There are only three people at the kiosk: Chi, Lan and Phong. Behind the carousel, a “girl” in a red cap and a yellow T-shirt is running. She is wearing big blue trainers with white lines. | Ảnh của Nam, 10:15 sáng. Chị Chi đang ở trong quầy kem, đưa kem cho Lan. Phong cũng đang cầm kem. Ở quầy kem chỉ có ba người: chị Chi, Lan và Phong. Sau đu quay, một “cô gái” đội mũ đỏ, mặc áo vàng đang chạy. “Cô” đi đôi giày thể thao to màu xanh có sọc trắng. | Carousel | `nam_talk` |
| `td_tshirt` | yellow T-shirt / chiếc áo phông vàng | A yellow T-shirt in the bin next to the park gate. It is very big: size L. | Một chiếc áo phông vàng trong thùng rác cạnh cổng khu vui chơi. Áo rất to: cỡ L. | Park Gate | `bin_look` |
| `td_receipt` | costume shop receipt / hoá đơn tiệm hoá trang | A receipt from Sao Mai Costumes, under the yellow T-shirt. Saturday, 9:30 a.m.: one long black wig and one red cap. There is no name on it. | Hoá đơn của tiệm Sao Mai, nằm dưới chiếc áo vàng. Thứ Bảy, 9:30 sáng: một bộ tóc giả dài màu đen và một mũ đỏ. Không ghi tên. | Park Gate | `bin_look` (doc `td_receipt`) |
| `td_trainers` | Dat’s trainers / đôi giày thể thao của anh Đạt | Dat is wearing big blue trainers with white lines. | Anh Đạt đang đi đôi giày thể thao to màu xanh có sọc trắng. | Park Gate | `dat_shoes` |

---

## 9. Tài liệu (`C.docs`)

**`td_sign`** — kind `notice` (biển gian ném lon, chỉ để xem, không có câu hỏi)
- THROW AND WIN! / NÉM LÀ THẮNG!
- 3 balls: 10,000 VND / 3 quả bóng: 10.000 đồng
- Two cans down: a small teddy bear / Đổ hai lon: một con gấu bông nhỏ
- All the cans down: the BIG teddy bear! / Đổ hết các lon: con gấu bông TO!
- Good luck! / Chúc may mắn!

**`td_witness`** — kind `table`, title: WITNESSES — Saturday, 10:15 a.m. (trang sổ tay của thám tử)
head: Witness · Tall or short? · Hair · Clothes · Shoes · Running

| Witness | Tall or short? | Hair | Clothes | Shoes | Running |
|---|---|---|---|---|---|
| Mrs. Thoa | tall | long, black | red cap, yellow T-shirt, no glasses | ? | very fast, to the carousel |
| Ti | ? | long | yellow T-shirt | very big, blue, white lines | very fast |
| Minh | tall | long, black | red cap, no glasses | ? | very, very fast, to the gate |

vi: NHÂN CHỨNG — Thứ Bảy, 10:15 sáng · Cột: Nhân chứng · Cao hay thấp? · Tóc · Quần áo · Giày · Chạy · Bà Thoa — cao — dài, đen — mũ đỏ, áo phông vàng, không đeo kính — ? — rất nhanh, về phía đu quay · Bé Ti — ? — dài — áo phông vàng — rất to, màu xanh, sọc trắng — rất nhanh · Minh — cao — dài, đen — mũ đỏ, không đeo kính — ? — rất, rất nhanh, xuống cổng · (? = nhân chứng không thấy)

**`td_receipt`** — kind `receipt`, title SAO MAI COSTUMES
- Saturday — 9:30 a.m.
- 1 long black wig ........ 30,000 VND
- 1 red cap ........ 10,000 VND
- One day only. / Chỉ thuê một ngày.
- Please bring them back before 5:00 p.m. / Vui lòng mang trả trước 5 giờ chiều.
- Thank you! / Cảm ơn!
vi: TIỆM ĐỒ HOÁ TRANG SAO MAI · Thứ Bảy — 9:30 sáng · 1 bộ tóc giả dài màu đen ........ 30.000 đồng · 1 mũ đỏ ........ 10.000 đồng · Chỉ thuê một ngày. · Vui lòng mang trả trước 5 giờ chiều. · Cảm ơn!

---

## 10. Từ vựng chính (`C.vocab`) — 18 từ

| id | en | IPA | vi | ví dụ | dạy ở | dùng trong thử thách |
|---|---|---|---|---|---|---|
| `teddy_bear` | teddy bear | /ˈtedi beə/ | gấu bông | The big teddy bear is the first prize. — Con gấu bông to là giải nhất. | intro | td_missing, td_q_crane |
| `prize` | prize | /praɪz/ | giải thưởng, phần thưởng | There are small bears on the prize shelf. — Có những con gấu nhỏ trên kệ phần thưởng. | intro | td_missing, td_q_crane |
| `ankle` | ankle | /ˈæŋkl/ | mắt cá chân | Ouch! My ankle hurts. — Ui! Mắt cá chân tớ đau quá. | intro | td_push |
| `stall` | stall | /stɔːl/ | gian hàng, gian trò chơi | Dung’s stall has a big sign: THROW AND WIN! — Gian trò chơi của anh Dũng có tấm biển to: NÉM LÀ THẮNG! | dung_talk | td_q_hair |
| `long_hair` | long hair | /ˌlɒŋ ˈheə/ | tóc dài | Vy has long hair. — Vy có mái tóc dài. | dung_talk | td_q_hair, td_q_looks |
| `push` | push | /pʊʃ/ | xô, đẩy | Please don’t push your friends. — Đừng xô đẩy bạn nhé. (forms: pushes) | dung_talk | td_push |
| `witness` | witness | /ˈwɪtnəs/ | nhân chứng | Mrs. Thoa is a witness. — Bà Thoa là một nhân chứng. (forms: witnesses) | thoa_talk | td_thoa_shirt, td_read_witness |
| `tall` | tall | /tɔːl/ | cao | Minh is very tall. — Minh rất cao. | thoa_talk | td_vy_short, td_q_tshirt, td_yen_boy |
| `cap` | cap | /kæp/ | mũ lưỡi trai | She is wearing a red cap. — Cô ấy đang đội một chiếc mũ lưỡi trai đỏ. (forms: caps) | thoa_talk | td_thoa_shirt, td_fill_is, td_w_vy, td_q_photo |
| `t_shirt` | T-shirt | /ˈtiː ʃɜːt/ | áo phông | Chi’s T-shirt is yellow. — Áo phông của chị Chi màu vàng. (forms: T-shirts) | thoa_talk | td_thoa_shirt, td_q_tshirt |
| `trainers` | trainers | /ˈtreɪnəz/ | giày thể thao | He is wearing blue trainers. — Anh ấy đang đi giày thể thao màu xanh. | ti_talk | td_ti_shoes, td_dat_shoes |
| `short` | short | /ʃɔːt/ | thấp; ngắn | Vy is short, but her hair is long. — Vy thấp, nhưng tóc bạn ấy dài. | vy_talk (vocab) | td_vy_short, td_yen_boy |
| `shy` | shy | /ʃaɪ/ | nhút nhát | Vy is shy. She never talks in class. — Vy nhút nhát. Bạn ấy không bao giờ nói trong lớp. | vy_talk | td_q_char |
| `kind` | kind | /kaɪnd/ | tốt bụng | Dung is kind to everybody. — Anh Dũng tốt bụng với mọi người. | dat_talk | td_dat_kind, td_w_kind |
| `confident` | confident | /ˈkɒnfɪdənt/ | tự tin | Phong is always very confident. — Phong lúc nào cũng rất tự tin. | chi_talk | td_phong_conf |
| `glasses` | glasses | /ˈɡlɑːsɪz/ | kính đeo mắt | Nam wears glasses. — Nam đeo kính. | nam_talk | td_read_witness |
| `wig` | wig | /wɪɡ/ | tóc giả | The long black hair is a wig! — Mái tóc dài đen là tóc giả! (forms: wigs) | ch1 end | td_think, td_read_receipt, td_order_wig, td_w_wig |
| `receipt` | receipt | /rɪˈsiːt/ | hoá đơn | There is no name on the receipt. — Trên hoá đơn không có tên. | bin_look | td_read_receipt |

*(`short` có vocab step trong `vy_talk` ngay trước `td_vy_short`.)*

## 11. Bài học (`C.lessons`) — 3 bài

### `looks` — Tả ngoại hình: be, have, wear (hiện ở `dung_talk`)
- Muốn hỏi ai đó trông thế nào: What does she look like? — She is tall.
- be + tính từ (cao, thấp…): She is tall. · He is short.
- have / has + mái tóc: She has long black hair. · He has short hair. (he, she → has)
- Tính từ đứng TRƯỚC danh từ, ngược với tiếng Việt: long black hair = tóc dài màu đen.
- Đồ đang mặc, đang đeo: She is wearing a red cap. · He isn’t wearing glasses.
- “hair” chỉ cả mái tóc, không thêm s. “hairs” là khi đếm từng sợi: three long hairs = ba sợi tóc dài.
Ví dụ: She is tall. — Cô ấy cao. · She has long black hair. — Cô ấy có mái tóc dài màu đen. · He has short hair. — Anh ấy có mái tóc ngắn. · What does she look like? — Cô ấy trông như thế nào?
**quick `td_q_looks`** (words: long_hair) — Muốn nói “Cô ấy có mái tóc dài”, câu nào đúng?
- ✔ She has long hair.
- ✘ She is long hair. — *Có mái tóc thì dùng “has”: She has long hair. “is” đi với tính từ như tall, short.*
- ✘ She have long hair. — *“She” (cô ấy) đi với “has”, không phải “have”.*

### `cont` — Hiện tại tiếp diễn: am / is / are + V-ing (hiện ở `thoa_talk`)
- Dùng cho việc ĐANG xảy ra lúc nói: She is wearing a red cap. (Cô ấy đang đội mũ đỏ.)
- Cách tạo: I am · he / she / it is · you / we / they are + động từ thêm -ing.
- Thêm -ing: wear → wearing, buy → buying · take → taking (bỏ e) · run → running, sit → sitting (gấp đôi chữ cuối).
- Phủ định: She isn’t wearing glasses. · Câu hỏi: Is he running? — Yes, he is. / No, he isn’t.
- Còn dùng cho kế hoạch sắp tới, đã hẹn trước: He is coming back at twelve o’clock.
Ví dụ: She is wearing a yellow T-shirt. — Cô ấy đang mặc áo phông vàng. · The girl is running to the gate. — Cô gái đang chạy ra cổng. · Vy isn’t wearing a cap. — Vy không đội mũ lưỡi trai. · He is coming back at twelve o’clock. — Cậu ấy sẽ quay lại lúc 12 giờ.
**quick `td_q_cont`** — Bây giờ Phong đang chạy. Chọn câu đúng.
- ✔ Phong is running.
- ✘ Phong running. — *Thiếu “is”. Hiện tại tiếp diễn cần am / is / are + V-ing: Phong is running.*
- ✘ Phong is run. — *Sau “is” phải là động từ thêm -ing: running (run → running, gấp đôi chữ n).*

### `character` — Tả tính cách (hiện ở `vy_talk`)
- Ngoại hình là trông thế nào (tall, long hair). Tính cách là con người ra sao.
- kind = tốt bụng · shy = nhút nhát · confident = tự tin · funny = vui tính · clever = thông minh · creative = sáng tạo
- Cách nói: He is kind. · She is very shy.
- Hỏi tính cách: What is he like? — He is kind. (Khác với What does he look like? — hỏi ngoại hình.)
Ví dụ: Dung is kind. — Anh Dũng tốt bụng. · Vy is very shy. — Vy rất nhút nhát. · Phong is confident. — Phong tự tin. · What is Phong like? — Phong là người thế nào?
**quick `td_q_char`** (words: shy) — Vy rất ít nói, gặp người lạ là đỏ mặt. Vy là người thế nào?
- ✔ Vy is shy.
- ✘ Vy is confident. — *“confident” là tự tin, nói năng mạnh dạn. Vy ít nói, hay đỏ mặt: Vy “shy” (nhút nhát).*
- ✘ Vy is funny. — *“funny” là vui tính, hay pha trò. Vy ít nói, hay đỏ mặt: Vy “shy”.*

---

## 12. Hai chương

### Chương 1 — The Girl in the Red Cap / Cô gái đội mũ đỏ
**recap:** Sáng thứ Bảy, nhóm bạn 6A đi khu vui chơi, Phong lớp 6B đi cùng. Lúc 10 giờ 15, anh Dũng ở gian ném lon bị một cô gái tóc dài đội mũ đỏ xô ngã: anh trẹo chân, ngất một lúc rồi tỉnh, giờ đã không sao. Con gấu bông giải nhất biến mất. Việc đầu tiên: hỏi anh Dũng và các nhân chứng.

**Mục tiêu (mỗi mục 2 gợi ý, gợi ý 2 chỉ chỗ bấm):**
1. Hỏi anh Dũng, rồi xem quầy ném lon và kệ phần thưởng — done `beat:dung_talk`, `clue:td_hair`, `beat:shelf_look`
   - Anh Dũng đứng ở bên trái gian ném lon. Sau khi hỏi anh, hãy nhìn thật kỹ quầy và kệ đựng gấu bông.
   - Bấm vào anh Dũng (đội mũ đỏ, bên trái quầy sọc đỏ trắng). Rồi bấm vào quầy ném lon ở giữa tường trên, sau đó bấm vào kệ gấu bông ngay bên phải quầy.
2. Hỏi bà Thoa bán bóng bay, rồi nói chuyện với bạn nữ ở ghế đá — done `stmt:thoa_girl`, `beat:vy_talk`
   - Bà Thoa đứng cạnh xe bóng bay. Bạn nữ tóc dài ở ghế đá phía dưới.
   - Bấm vào bà Thoa trước xe bóng bay ở bên phải. Rồi bấm vào bạn nữ ở ghế đá, góc dưới bên trái.
3. Nói chuyện với anh áo xám đang mang nước cho anh Dũng — done `beat:dat_talk`
   - Có một anh cao, mặc áo xám, đứng cạnh anh Dũng. Hãy hỏi anh Dũng trước đã.
   - Bấm vào anh áo xám đứng trước quầy ném lon, ngay bên phải anh Dũng.
4. Sang khu đu quay: hỏi bé Ti, Minh, chị bán kem và xem ảnh của Nam — done `stmt:ti_shoes`, `stmt:minh_fast`, `clue:td_photo`
   - Khu đu quay là cửa ghi “Carousel” ở tường bên phải dãy gian trò chơi. Nhớ hỏi bà Thoa trước khi gặp chị bán kem.
   - Ở khu đu quay: bấm vào bé Ti (góc dưới bên trái, cạnh đu quay), Minh (gần lối xuống cổng ở phía dưới), chị bán kem trước quầy kem vàng (góc trên bên phải), rồi bấm vào Nam đeo kính (bên phải, phía dưới).

**Cảnh cuối chương 1 (`end`):**
1. nar: Mọi người quay về gian ném lon. Phong gãi đầu: đoán hai lần, sai cả hai.
2. say me: **Let’s look at our notes on the three witnesses.** / Mình cùng xem lại ghi chép về ba nhân chứng nhé.
3. doc `td_witness`
4. **read `td_read_witness`** — doc `td_witness` (words: witness, glasses)
   - `td_rw1` What do all three witnesses say?
     - ✔ The girl has long hair.
     - ✘ The girl is short. — *Bà Thoa và Minh đều nói “tall” (cao). Không ai nói “short”.*
     - ✘ The girl is wearing glasses. — *Bà Thoa và Minh đều ghi “no glasses”: cô gái không đeo kính.*
   - `td_rw2` Who talks about the shoes?
     - ✔ Ti
     - ✘ Mrs. Thoa — *Ở cột Shoes, bà Thoa có dấu “?”: bà không thấy giày. Chỉ bé Ti nói về giày.*
     - ✘ Minh — *Ở cột Shoes, Minh có dấu “?”. Chỉ bé Ti nói về giày (vì bé nhỏ nên nhìn xuống chân).*
   - `td_rw3` How is the girl running?
     - ✔ very fast
     - ✘ very slowly — *Cả ba nhân chứng đều nói “very fast”: rất nhanh. Minh còn không đuổi kịp.*
     - ✘ with Minh — *Minh chạy ĐUỔI THEO cô gái, nhưng không kịp. Cô gái chạy “very fast”.*
5. nar: Bạn lấy sợi tóc trong sổ tay ra xem lại. Tóc bóng và cứng như nhựa. “Cô gái” chạy nhanh đến mức Minh không đuổi kịp. Lại đi giày thể thao to như giày của bố bé Ti…
6. say me: **This hair isn’t real. Maybe it’s a wig!** / Mái tóc này không phải thật. Có khi là tóc giả!
7. vocab `wig`
8. **mcq `td_think`** (words: wig)
   Q: Tóc nhựa, chạy rất nhanh, giày thể thao rất to. Bạn nghĩ gì về “cô gái” này?
   - ✔ Maybe the “girl” is a boy in a wig.
   - ✘ The girl is Vy. She has long hair. — *Vy thấp (short), còn cả bà Thoa và Minh đều nói cô gái cao (tall). Bà Thoa còn thấy Vy ngồi ở ghế đá cả buổi sáng.*
   - ✘ The girl is Chi. She has a yellow T-shirt. — *Ảnh của Nam lúc 10:15: chị Chi đang ở trong quầy kem, còn “cô gái” thì đang chạy sau đu quay.*
9. say phong: **A boy? In a wig? Hmm… maybe.** / Con trai á? Đội tóc giả á? Hừm… cũng có thể.
10. nar: Đúng lúc ấy, một người cầm máy ảnh chạy tới. Là chị Thu Hà!
11. say thuha: **Hello, everyone! Is everybody OK?** / Chào các em! Mọi người có sao không?
12. say thuha: **It’s 10:30. I’m here for a story about the fun park.** / Bây giờ là 10:30. Chị đến để viết bài về khu vui chơi.
13. stmt `thuha_time`
14. say nam: **10:30? Only fifteen minutes! You’re very fast, Thu Ha.** / 10:30 á? Mới có mười lăm phút! Chị đến nhanh quá, chị Thu Hà.
15. say thuha: **Reporters are always fast!** / Phóng viên thì lúc nào chẳng nhanh!
16. nar: Chị Thu Hà đứng nhìn con hạc giấy trên kệ phần thưởng rất lâu, rồi chụp liền mấy tấm ảnh.
17. say phong: **How does she know about the bear? Strange…** / Sao chị ấy biết chuyện con gấu nhỉ? Lạ thật…
17a. nar: Gian ném lon đã xem xét xong, chị Thu Hà cũng chụp ảnh xong. Bạn cẩn thận lấy con hạc THE trên kệ, kẹp vào sổ tay cạnh con hạc SAVE.
17b. clue `td_crane` (con hạc biến khỏi kệ phần thưởng)
18. say dung: **Detectives, please work together. Find my bear!** / Hai thám tử ơi, làm cùng nhau đi. Tìm giúp anh con gấu!
19. say lan: **Phong, work with the detective today. Please?** / Phong, hôm nay cậu làm cùng thám tử nhé. Đi mà?
20. say phong: **Hmm… OK. Just today! The girl runs to the gate. Let’s go, detective!** / Hừm… Được thôi. Chỉ hôm nay thôi đấy! Cô gái chạy xuống cổng. Đi nào, thám tử!
21. chapter

### Chương 2 — Big Blue Trainers / Đôi giày thể thao to màu xanh
**recap:** Ba nhân chứng đều nói “cô gái” cao, tóc dài, đội mũ đỏ, mặc áo vàng. Nhưng tóc của “cô” cứng như nhựa, “cô” chạy nhanh đến mức Minh không đuổi kịp, và đi giày thể thao rất to. Vy thấp và ngồi ở ghế đá cả buổi sáng. Ảnh của Nam lúc 10:15 cho thấy chị Chi ở trong quầy kem. Chị Thu Hà đến chỉ 15 phút sau. Giờ Phong làm cùng bạn: ra cổng thôi!

**Mục tiêu:**
1. Cùng Phong ra cổng khu vui chơi, xem thùng rác — done `clue:td_tshirt`, `clue:td_receipt`
   - Từ khu đu quay, đi qua cửa ghi “Park gate” ở phía dưới. Phong đang đứng cạnh một thùng rác.
   - Ở cổng khu vui chơi, bấm vào thùng rác màu xanh lá ở phía trên, ngay bên trái bụi cây bên phải.
2. Hỏi chị Thu Hà ở cổng — done `beat:thuha_talk`
   - Chị Thu Hà cầm máy ảnh, đứng ở bên trái khu cổng.
   - Ở cổng khu vui chơi, bấm vào chị Thu Hà đứng gần chòi bán vé ở bên trái.
3. Vào tiệm Sao Mai: hỏi cô Yến, rồi xem kệ tóc giả — done `stmt:yen_boy`, `beat:wigs_look`
   - Tiệm Sao Mai là cửa ghi “Sao Mai Costumes” ở tường bên phải khu cổng. Mang theo hoá đơn tìm thấy trong thùng rác.
   - Trong tiệm: bấm vào cô Yến đứng bên trái quầy thu tiền. Rồi bấm vào kệ đầu ma-nơ-canh đội tóc giả ở tường trên, bên phải quầy.
4. Nói chuyện lại với anh Đạt ở ghế đá gần cổng — done `clue:td_trainers`, `flag:dat_lie`
   - Hỏi cô Yến xong, hãy quay ra cổng. Anh Đạt đang đứng đợi ai đó.
   - Ở cổng khu vui chơi, bấm vào anh Đạt đứng bên trái ghế đá ở góc dưới bên phải, gần cửa tiệm Sao Mai.
5. Cùng Phong xếp lại các việc buổi sáng — done `flag:timeline`
   - Phong muốn cùng bạn xếp các việc theo giờ. Sổ tay đã có đủ giờ giấc.
   - Ở cổng khu vui chơi, bấm vào Phong đứng cạnh thùng rác, phía trên ở giữa.

**Cảnh cuối chương 2 (`end`):**
1. nar: Bạn và Phong gọi mọi người ra cổng: Lan, Minh, Nam, anh Dũng (đi tập tễnh, bà Thoa dìu), chị Chi, cô Yến và cả chị Thu Hà. Anh Đạt vẫn đứng cạnh ghế đá, mặt cúi gằm.
2. say dung: **Detective, do you know the answer?** / Thám tử, em biết đáp án rồi à?
3. nar: Trước khi trả lời, hãy mở **sổ tay** vụ án và xem lại các manh mối: sợi tóc nhựa trên quầy, con hạc giấy, ảnh của Nam lúc 10:15, áo phông vàng cỡ L, hoá đơn thuê tóc giả, đôi giày của anh Đạt. Rồi chọn người đã lấy con gấu bông và manh mối chứng minh điều đó.
4. **accuse `td_who`**
   - q: Ai là “cô gái đội mũ đỏ” đã lấy con gấu bông? Manh mối nào chứng minh?
   - whoQ: 1. Ai là “cô gái” đó?
   - who: `dat`, `vy`, `chi` · culprit: `dat`
   - evid: `td_hair`, `td_crane`, `td_photo`, `td_tshirt`, `td_receipt`, `td_trainers` (cả 6 manh mối)
   - ev: `td_trainers`, `td_photo`
   - whyWho:
     - `vy`: Vy thấp (short), còn bà Thoa và Minh đều nói “cô gái” cao (tall). Bà Thoa còn thấy Vy ngồi gấp giấy ở ghế đá suốt buổi sáng.
     - `chi`: Ảnh của Nam lúc 10:15 cho thấy chị Chi đang ở trong quầy kem, đưa kem cho Lan, đúng lúc “cô gái” chạy qua sau đu quay. Chị Chi lại đi dép xăng-đan trắng nhỏ, không phải giày thể thao to.
   - whyEv: Manh mối này chưa nối “cô gái” với một người cụ thể. Hãy tìm manh mối cho thấy “cô gái” và người đó giống nhau ở một thứ không thay được.
   - whyE:
     - `td_hair`: Tóc nhựa cho biết “cô gái” đội tóc giả, nhưng chưa cho biết ai đội.
     - `td_crane`: Con hạc giấy là một bí ẩn khác. Nó không cho biết ai lấy con gấu.
     - `td_tshirt`: Áo cỡ L cho biết người đó cao lớn. Nhưng có nhiều người cao lắm; nó chưa chỉ ra là ai.
     - `td_receipt`: Hoá đơn cho biết có người thuê tóc giả dài lúc 9:30, nhưng trên đó không ghi tên.
   - why: Đúng rồi! “Cô gái” trong ảnh của Nam đi giày thể thao to màu xanh có sọc trắng, đúng như bé Ti kể. Anh Đạt đang đi đúng đôi giày ấy: tóc giả và áo thì bỏ được ngay, còn giày thì không kịp thay. Anh nói lúc đó mình ở quầy kem, nhưng trong ảnh không có anh. “Cô gái tóc dài” chính là anh Đạt đội tóc giả!
5. say dat: **Yes… it’s me. I’m so sorry, Dung.** / Vâng… là em. Em xin lỗi anh Dũng nhiều lắm.
6. nar: Đạt kể hết. Em gái Ngân của Đạt ốm cả tuần nay, chỉ nằm ở nhà. Ngân rất thích con gấu to ở gian ném lon. Ngày nào Đạt cũng ra chơi mà không thắng nổi. Sáng nay Đạt thuê tóc giả và mũ đỏ ở tiệm Sao Mai, mặc thêm cái áo vàng cũ ra ngoài áo xám, để anh Dũng không nhận ra mình. Lúc anh Dũng nắm tay giữ lại, Đạt hoảng quá, xô anh ra rồi bỏ chạy. Đạt không hề muốn anh bị đau. Chạy xuống cổng, Đạt nhét áo vàng vào thùng rác, cho con gấu, bộ tóc giả và cái mũ vào một cái túi to, gửi ở tiệm Sao Mai, rồi vội quay lại xem anh Dũng có sao không.
7. say dat: **I never want to hurt you. I’m really sorry.** / Em không bao giờ muốn làm anh đau. Em thật sự xin lỗi.
8. **mcq `td_why_wig`**
   Q: Vì sao anh Đạt phải đội tóc giả và mặc áo vàng?
   - ✔ Để anh Dũng không nhận ra: ngày nào Đạt cũng chơi ở gian ném lon.
   - ✘ Để đi diễn kịch ở khu vui chơi. — *Đạt không đi diễn. Đạt cải trang để anh Dũng không nhận ra mình, vì ngày nào anh Dũng cũng gặp Đạt ở gian trò chơi.*
   - ✘ Vì trời nắng quá. — *Mũ thì che nắng được, nhưng tóc giả dài thì không. Đạt cải trang để anh Dũng không nhận ra mình.*
9. say dat: **The bear is in my bag, at the costume shop.** / Con gấu ở trong túi của em, ở tiệm hoá trang ạ.
10. say yen: **Here’s your bag, Dat. And my wig, please!** / Túi của cháu đây, Đạt. Còn bộ tóc giả thì trả cô nhé!
11. nar: Đạt mở túi, lấy con gấu bông to ra, hai tay trao lại cho anh Dũng. Rồi Đạt lấy bộ tóc giả và cái mũ đỏ trong túi ra, trả cô Yến.
12. say dung: **Dat, you can’t take other people’s things. It’s wrong. But I understand.** / Đạt, em không được lấy đồ của người khác. Như thế là sai. Nhưng anh hiểu mà.
13. say dung: **Here. This small bear is for Ngan. And when she’s well, come and play. I can teach you to win!** / Này. Con gấu nhỏ này tặng bé Ngân. Khi nào em ấy khoẻ, hai anh em ra chơi nhé. Anh sẽ dạy em cách thắng!
14. nar: Đạt gọi video cho em gái. Trên màn hình điện thoại hiện ra một cô bé buộc tóc đuôi ngựa, má còn hơi đỏ vì sốt.
15. say ngan: **Wow! A teddy bear for me? Thank you, Dung! Thank you, Dat!** / Oa! Gấu bông cho em ạ? Em cảm ơn anh Dũng! Em cảm ơn anh Đạt!
16. **write `td_w_kind`** — Viết vào sổ tay: “Anh Dũng rất tốt bụng.” (words: kind)
    model: **Dung is very kind.**
    accepted: `{Dung|He} is {very |so |really |}kind{| to Dat| to Ngan}.` · `{Dung|He}’s {very |so |really |}kind.` · `Dung is a {very |}kind {man|person}.`
17. say phong: **Detective… you’re good. Really good.** / Thám tử… cậu giỏi đấy. Giỏi thật sự.
18. say phong: **Don’t tell everybody! Next time, I’m first. Or… maybe we can work together again.** / Đừng kể với ai nhé! Lần sau tớ sẽ là người đầu tiên. Hoặc là… có khi mình lại làm cùng nhau.
19. say lan: **Two detectives, one team!** / Hai thám tử, một đội!
20. say lan: **Let’s take some bread to Ngan. Our bakery is very quiet these days. We need customers.** / Mình mang ít bánh mì đến cho bé Ngân đi. Dạo này tiệm bánh nhà tớ vắng lắm. Nhà tớ đang cần khách.
21. say thuha: **Can I write a story about this? I don’t want to write Dat’s name.** / Chị viết bài về chuyện này được không? Chị sẽ không viết tên Đạt đâu.
22. say me: **Yes, please!** / Dạ, chị viết đi ạ!
23. say phong: **And the paper crane? Who puts it on the shelf?** / Còn con hạc giấy? Ai đặt nó lên kệ nhỉ?
24. nar: Bạn nhìn về phía ghế đá cạnh gian ném lon. Vy đã về từ lúc nào. Bạn mở sổ tay: con hạc THE nằm cạnh con hạc SAVE. SAVE… THE… Câu ấy còn dài. Hãy xem Bảng điều tra ở nhà bạn.
25. finish

---

## 13. Đếm thử thách: 32 (trong khoảng 24–34)

intro 1 (`td_missing`) · dung_talk 2 (`td_ask_look`, `td_push`) · stall_look 1 (`td_q_hair`) · shelf_look 1 (`td_q_crane`) · thoa_talk 2 (`td_thoa_shirt`, `td_fill_is`) · vy_talk 2 (`td_vy_short`, `td_w_vy`) · ti_talk 1 (`td_ti_shoes`) · minh_talk 1 (`td_minh_fast`) · dat_talk 1 (`td_dat_kind`) · chi_talk 1 (`td_phong_conf`) · nam_talk 2 (`td_q_photo`, `td_fill_run`) · cuối chương 1: 2 (`td_read_witness`, `td_think`) · bin_look 2 (`td_q_tshirt`, `td_read_receipt`) · thuha_talk 1 (`td_order_wig`) · yen_talk 2 (`td_ask_yen`, `td_yen_boy`) · wigs_look 1 (`td_w_wig`) · dat_shoes 2 (`td_dat_shoes`, `td_contra_dat`) · phong_time 1 (`td_time`) · cuối chương 2: 3 (`td_who`, `td_why_wig`, `td_w_kind`) · câu hỏi nhanh của bài học 3 (`td_q_looks`, `td_q_cont`, `td_q_char`).

Các loại: mcq 17 (nghe: `td_push`, `td_thoa_shirt`, `td_ti_shoes`, `td_minh_fast`, `td_yen_boy`; nhìn ảnh: `td_q_photo`) · order 3 · fill 2 · read 2 · write 3 · contra 1 · timeline 1 · accuse 1. Không có mcq nào bắt đầu bằng “Ai đã / Ai đang”.

---

## 14. Phần của vụ trong câu chuyện lớn (`cases/mua-1.js`)

**Con hạc:** `C.crane = { n: 2, word: 'THE' }` — trên kệ phần thưởng của gian ném lon. Giấy trắng, chữ in hoa mực xanh.

**Ghi chú trên Bảng điều tra (`C.notes`):**
- `td_crane2` · `cranes` · Con hạc giấy thứ hai: trên kệ phần thưởng của gian ném lon ở khu vui chơi, giữa những con gấu bông nhỏ. Giấy trắng, chữ THE in hoa bằng mực xanh. Lúc ấy ở gần đó có: Vy (6B, ngồi gấp giấy ở ghế đá ngay cạnh), Phong, Nam (đi chơi cùng lớp), và chị Thu Hà đến rất nhanh. SAVE THE… là gì?
- `td_tuan` · `cranes` · Hôm ấy anh Tuấn không đi khu vui chơi: anh phụ tiệm bánh cả ngày (Lan kể). Vậy anh Tuấn không thể đặt con hạc THE.
- `td_vy` · `cranes` · Vy, lớp 6B, bạn cùng lớp Phong: tóc dài, nhỏ người, rất ít nói, rất thích gấp giấy. Bà Thoa kể Vy ngồi ở ghế đá cạnh gian ném lon cả buổi sáng. Vy không lấy con gấu, nhưng bạn ấy về lúc nào không ai để ý.
- `td_thuha` · `thuha` · Anh Dũng bị xô ngã lúc 10:15. Mới 10:30 chị Thu Hà đã có mặt, máy ảnh trên tay, nói là “đến viết bài”. Sao chị biết tin nhanh thế? Chị còn đứng nhìn và chụp con hạc giấy rất lâu.
- `td_phong` · `phong` · Vụ gấu bông: Phong đoán sai hai lần (Vy, rồi chị Chi), nhưng chính Phong tìm ra cái áo vàng trong thùng rác. Cuối vụ Phong nói: “Cậu giỏi đấy. Giỏi thật sự.” Có khi Phong sẽ thành bạn?
- `td_bakery` · `bakery` · Lan kể dạo này tiệm bánh vắng khách. Lan mang bánh mì nhà mình tặng bé Ngân, em gái anh Đạt.

**Sợi chỉ đỏ (`C.links`):** `[['cranes', 'thuha'], ['phong', 'cranes']]`

**Bài báo (`C.news`)** — no 2 · by Thu Ha · picture `td_photo`
- headline: **The Girl in the Red Cap Is a Boy!** / “Cô gái đội mũ đỏ” là… một cậu con trai!
- Saturday is a busy day at the fun park. / Thứ Bảy là ngày đông vui ở khu vui chơi.
- A “girl” with long hair and a red cap takes the big teddy bear from a game stall. / Một “cô gái” tóc dài, đội mũ đỏ lấy con gấu bông to ở một gian trò chơi.
- She pushes Dung, and he falls. Dung is OK now. / “Cô” xô anh Dũng ngã. Giờ anh Dũng đã ổn.
- But the “girl” is a fifteen-year-old boy in a long wig! His big blue trainers tell the truth. / Nhưng “cô gái” là một cậu con trai mười lăm tuổi đội tóc giả dài! Đôi giày thể thao to màu xanh đã nói lên sự thật.
- The boy is very sorry, and Dung is very kind: the boy’s little sister has a new teddy bear. / Cậu bé rất hối hận, còn anh Dũng thì rất tốt bụng: em gái của cậu có một con gấu bông mới.
- next: Số sau: Chuyện lạ ở một nhà hàng gần phố Bạch Đằng. Và một câu hỏi lớn: ai gấp những con hạc giấy SAVE… THE…?

---

## 15. Từ cho `C.dict` (dự kiến; chạy bài kiểm tra để bổ sung từ còn thiếu)

fun=vui (fun park = khu vui chơi) · park=công viên · carousel=đu quay ngựa gỗ · kiosk=quầy nhỏ, ki-ốt · ice=băng, đá · cream=kem (ice cream = kem) · balloon / balloons=bóng bay · sell=bán · throw=ném · cans=lon (số nhiều) · counter=quầy · shelf=cái kệ · hairs=những sợi tóc · shiny=bóng loáng · hard=cứng; khó · real=thật · hold=cầm, nắm · arm=cánh tay · pushes=xô, đẩy · fall=ngã · difficult=khó · luck=sự may mắn · balls=quả bóng (số nhiều) · down=xuống, đổ xuống · bench=ghế dài, ghế đá · folding=đang gấp · past=qua (runs past me = chạy vụt qua em) · catch=bắt kịp · runner=người chạy · ill=ốm · sister=chị gái, em gái · thief=kẻ trộm · uniform=đồng phục · leave=rời đi · giving=đang đưa · bin=thùng rác · rents / rent=thuê · costume / costumes=đồ hoá trang · princess=công chúa · dresses=váy (số nhiều) · superhero=siêu nhân · clothes=quần áo · waiting=đang đợi · friend=bạn · lines=sọc, đường kẻ · race=cuộc đua · hurt=đau, làm đau · understand=hiểu · teach=dạy · story=câu chuyện, bài báo · reporter=phóng viên · hears=nghe · news=tin tức · clever=thông minh · strange=lạ · team=đội · together=cùng nhau · order=thứ tự (in order = theo thứ tự) · customers=khách hàng · busy=bận, đông vui · truth=sự thật · wrong=sai · well=khoẻ (when she’s well = khi em ấy khoẻ) · dong=đồng (tiền Việt) · only=chỉ · moment=khoảnh khắc (for a moment = một lúc) · closes / opens=nhắm / mở · stop=dừng lại · someone=ai đó · person=người · thousand=nghìn · popular=được ưa chuộng.

---

## 16. Vì sao vụ này công bằng (để người duyệt kiểm tra)

- “Cô gái” cao (bà Thoa, Minh), tóc dài đen, mũ đỏ, áo vàng; chạy rất nhanh (Minh, bé Ti); giày thể thao rất to màu xanh sọc trắng (bé Ti, ảnh của Nam); tóc cứng như nhựa (quầy ném lon).
- **Vy** bị loại vì: thấp (cả ba nhân chứng không ai nói thấp; hai người nói cao), không đội mũ, bà Thoa thấy Vy ngồi ở ghế đá cả buổi sáng.
- **Chị Chi** bị loại vì: ảnh của Nam lúc 10:15 thấy chị trong quầy kem đúng lúc “cô gái” chạy; chị đi dép xăng-đan nhỏ, mũ đỏ vẫn treo trên móc.
- **Đạt**: con trai tóc ngắn nên Phong gạt ngay (đó là cái bẫy của mẹo cải trang); nhưng Đạt cao, quay lại với áo ướt mồ hôi, có lý do muốn con gấu, nói dối là đang ở quầy kem (ảnh của Nam không có Đạt), và đi đúng đôi giày “cô gái” đi. Cô Yến tả người thuê tóc giả: cao, tóc ngắn đen, giày thể thao to màu xanh.
- Trẻ tinh ý có thể nghi Đạt ngay từ chương 1 (áo ướt mồ hôi, câu “I’m at the ice-cream kiosk then”, rồi ảnh của Nam). Đó là phần thưởng cho trẻ chú ý, không phá chuyện.
- Con hạc giấy, chị Thu Hà, Vy: hạt giống cho Vụ 8, không liên quan đến con gấu, và lời giải thích khi chọn sai đã nói rõ điều đó.

## 17. Ghi chú cho người dựng (`data.js`, `story.js`, `art.js`)

- Lời khai `yen_boy` viết “twelve o'clock” bằng dấu nháy thẳng (') để Bảng thời gian (`td_time`) nhận ra đó là một ghi chép có giờ.
- Manh mối `td_photo` ghi rõ “ở quầy kem chỉ có ba người: chị Chi, Lan và Phong”, để thử thách mâu thuẫn `td_contra_dat` công bằng (không có anh Đạt ở quầy kem).
- Cuối vụ: bộ tóc giả và cái mũ nằm trong cái túi gửi ở tiệm Sao Mai (anh Đạt không có ba lô).

- Câu “Ten thousand dong” của chị Chi: thêm `dong` vào `C.dict` (hoặc `C.names`).
- `td_dat1` (chương 1, ở `td_games`) và `td_dat2` (chương 2, ở `td_gate`) là cùng một người `dat`; tương tự `td_phong1` / `td_phong2`.
- Lan chỉ ở `td_games`; câu nói của Lan ở cảnh cuối là lời trong cảnh, không cần đứng cạnh.
- Ngân chỉ nói một câu qua video ở cảnh cuối; vẫn khai trong `C.people` (không phải nghi phạm).
- Không dùng chữ “dat” trong bất kỳ chữ nào của phim mở đầu (bài kiểm tra tìm chuỗi này).
