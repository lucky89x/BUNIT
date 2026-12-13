# Vụ 6 — Footprints in the Rice Flour / Dấu chân trong bột (kịch bản)

Mã vụ: `tet` · tiền tố manh mối, phòng, nhịp (beat), thử thách: `tt_` · tên đồ đạc và kiểu sàn/tường/xung quanh tự vẽ: `tet_…`
Đã đối chiếu với `docs/kich-ban/00-chung.md` (tên, hạt giống cho Vụ 8, con hạc, tiền tố, ngữ pháp) và với `rules()` trong `tests/content.test.js`.

**Ngữ pháp được dùng (tới Unit 6):** hiện tại đơn (be, have, động từ thường, always / never / every…), there is / there are, giới từ chỉ vị trí, ’s,
hiện tại tiếp diễn, tả người, chỉ đường, so sánh hơn (*bigger than*), danh từ đếm được / không đếm được, must / mustn’t,
**should / shouldn’t**, **some / any** (cả *anybody, nobody, someone, somebody*), can / can’t, câu mệnh lệnh, let’s.
**Không có thì quá khứ** (không was / were / did / -ed quá khứ, không *lost, broke, took…*). Chuyện đã qua kể bằng lời dẫn tiếng Việt, hoặc bằng
hiện tại đơn “kể chuyện” như các vụ trước (*Then a box falls on me. I run in. A man runs out of the back door.*).
Câu hỏi chỉ dùng những mẫu đã gặp từ trước (*What does he look like? Where…? Is there…? Are you…?*); **không dùng** *why, because, so* (Unit 7).
Trong câu tiếng Anh viết **Tet** (không dấu, có trong `C.names`); lời tiếng Việt viết **Tết**.

---

## 1. Thẻ vụ án

| Trường | Giá trị |
|---|---|
| id | `tet` |
| title / titleVi | Footprints in the Rice Flour / Dấu chân trong bột |
| grade · unit · order · size | 6 · 6 · 6 · `short` |
| place | `market` (Chợ) |
| after | `['stone']` |
| minutes | 30 |
| cover | `tt_flour` |
| culprit | `luc` |
| start | `{ room: 'tt_lane', x: 10, y: 5.6 }` |
| focus | Phong tục Tết: bánh chưng, tiền lì xì, hoa đào / hoa mai, thăm họ hàng, xông đất · should / shouldn’t: You shouldn’t sweep the floor at Tet · some / any: There aren’t any footprints |
| blurb | Hai ngày trước Tết, chợ cũ cuối phố Bạch Đằng đông nghịt người. Một thùng hàng rơi trúng bà Năm bán bánh chưng, túi tiền lì xì bà để dành cho các cháu biến mất. Trên lớp bột gạo chỉ có một hàng dấu chân. Tai nạn, hay có người cố ý? |
| names (tên riêng, không cần nghĩa) | Nam, Luc, Xuan, Khoa, Tho, Lan, Phong, Hanh, Thu, Ha, Vy, Long, Khang, Tu, Quach, Phat, Bach, Dang, Hai, Duong, Tet, PHUC, Mr, Mrs, SAVE, THE, OLD, SHOPS, ON |
| ranks (32 thử thách → tối đa 320) | 0 Thám tử tập sự · 180 Thám tử nhí · 250 Thám tử tài ba · 290 Thám tử lừng danh |

**Dòng spec trong `tests/content.test.js`** (chỉ thêm `notYet`, vì lời khai của Lực chỉ có **sau** bước kết luận):
`tet: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34], notYet: ['tt_luc'] },`
Vụ này có: 4 phòng · 2 chương · 3 nghi phạm · **8 manh mối** (7 trước bước kết luận + `tt_luc`) · **19 từ** · **3 bài học** · **32 thử thách**.

**Mẹo của vụ:** “người hùng” chạy đi kêu cứu chính là thủ phạm. Lực kể: lúc 9:40 anh đứng bán hàng trước sạp; nghe tiếng ầm, anh chạy vào,
thấy **một người đàn ông đội mũ đen** chạy ra cửa sau với túi tiền, và **anh đuổi theo** ra cửa sau. Nhưng:
1. Trên lớp bột gạo giữa kệ hàng và cửa sau chỉ có **một hàng dấu chân**, mũi giày đều hướng ra cửa sau. Hai người cùng chạy ra (kẻ trộm + Lực) thì phải có **hai** hàng. Chẳng có người đàn ông nào cả.
2. Ảnh chị Thu Hà chụp **đúng 9:40**, ngay trước tiếng ầm: trước sạp **không có ai**.
3. Dấu chân là giày thể thao to **đế răng cưa**. Giày của Lực đế răng cưa, **ướt sũng giữa trời nắng**, trong rãnh còn dính bột: Lực đã rửa giày ở vòi nước ngoài ngõ, nơi cái kéo to của sạp nằm trong xô nước.

Cái “mũ đen, áo khoác tối” Lực bịa ra làm Phong (và người chơi) nghĩ ngay tới **Khang** của Vụ 4. Cuối vụ mới lộ: không có kẻ trộm mũ đen nào,
nhưng **người trả tiền cho Lực** đúng là Khang.

---

## 2. Nhân vật

| Mã | Tên hiện trong game (`name`) | `role` | Nghi phạm? | `about` / tính cách |
|---|---|---|---|---|
| `me` | (thám tử) | | | nói “I”, được gọi là “detective” |
| `lan` | Lan | Lớp 6A, bạn cùng lớp | | Ấm áp, chu đáo. Ra chợ phụ sạp bánh của bà. Buồn vì Tết mà vắng khách, bố tính chuyện bán tiệm. |
| `phong` | Phong | Lớp 6B, “thám tử” hàng xóm | | Nhanh nhảu, tự tin, mê bánh chưng. Đoán vội ba lần (anh Khoa, bà Xuân, “gã mũ đen”), nhưng chính Phong tìm ra cái kéo trong xô và cùng bạn xếp lại buổi sáng. Cuối vụ: “Mình cần một cái tên cho đội!” |
| `hanh` | Grandma Hanh | Bà nội của Lan | | Hiền, lạc quan, khéo động viên. Dựng một sạp bánh nhỏ ở chợ Tết. Mỗi năm đặt mười cái bánh chưng của bà Năm. |
| `banam` | Mrs. Nam | Bà bán bánh chưng ở chợ cũ | | Hơn 70 tuổi, giọng sang sảng, cứng cỏi, hay đùa. Nhà bà bán bánh chưng ở chợ này bốn mươi năm. Không chịu dọn sạp đi. **Bị thùng hàng rơi trúng vai, ngã, ngất một lúc, bong gân cổ tay; đã tỉnh, cổ tay được băng, không sao.** |
| `luc` | Luc | Cậu phụ bán hàng của bà Năm, 17 tuổi | **có — thủ phạm** | Cao, tóc dựng, áo phông xanh lá, giày thể thao trắng to **đế răng cưa**. Mới đến xin việc một tuần trước Tết. Nói nhanh, nhiệt tình quá mức. Nhà nghèo, cần tiền ăn Tết; bị Khang thuê. Cuối vụ hối hận thật lòng, trả lại tiền, xin lỗi. |
| `baxuan` (mới) | Mrs. Xuan | Bà bán mứt Tết ở sạp bên cạnh | **có** | Nói to, hay để ý chuyện người khác, mê tín (“mùng Một không quét nhà!”). Ngày nào cũng cãi nhau với bà Năm (“Sạp bà ấy to hơn sạp tôi!”) nhưng thật ra rất quý bà Năm. Đi **guốc gỗ** đế nhỏ, phẳng, kêu lộc cộc; cầm **cái kéo nhỏ buộc ruy băng đỏ** để cắt nơ hộp mứt. |
| `khoa` (mới) | Khoa | Cháu nội bà Năm, 16 tuổi | **có** | Cao, áo khoác xanh dương, giày thể thao to nhưng **đế vòng tròn**. Hơi phụng phịu vì xin tiền lì xì sớm (để mua đàn ghi-ta) bị bà mắng. Thật ra đang xin chữ PHÚC tặng bà. |
| `ongtho` (mới) | Mr. Tho | Ông đồ viết chữ ở chợ Tết | | Râu tóc bạc, áo dài the đen, nói chậm rãi, hiền. Năm nay là người xông đất nhà Lan. |
| `thuha` | Thu Ha | Phóng viên trẻ | | Đang viết bài về chợ Tết. Lúc 9:40 định mua bánh chưng, thấy sạp không người, chụp một tấm ảnh rồi nghe tiếng ầm, sau đó sang chợ hoa chụp tiếp. |
| `vy` | Vy | Lớp 6B, bạn cùng lớp Phong | | Đi chợ hoa cùng bố mẹ. Rất ít nói, nhưng để ý mọi thứ. Bố Vy (một người đàn ông mặc vest xám, **không nói tên**, không xuất hiện thành nhân vật) đang nghe điện thoại. |
| `long` | Mr. Long | Bác bảo vệ trường | | Chỉ xuất hiện ở cảnh cuối: tình cờ đi chợ Tết, dẫn Lực đi kể với công an về Khang. |

Đúng 3 người `suspect: true`: `luc`, `baxuan`, `khoa`.
Nam **không** xuất hiện (ở câu lạc bộ rô-bốt cả buổi sáng, chỉ gửi ảnh); Khang **không** xuất hiện (chỉ được nhắc tên).

Hình tạm cho nhân vật mới (khai trong `data.js`: `TT.cast.looks.<mã> = TT.cast.looks.<mã> || {…}`):
- `baxuan`: `{ sex: 'f', skin: '#efc39b', hair: '#2a1e18', style: 'bun', shirt: '#7a3e8f', pants: '#2f2a35', adult: true, apron: '#f2d27a' }` (áo tím, tạp dề vàng).
- `khoa`: `{ sex: 'm', skin: '#e6b78c', hair: '#1a1411', style: 'short', shirt: '#3b6fc4', pants: '#2b2f38', tall: true }` (áo khoác xanh dương; **không** dùng màu vàng của Phong hay xanh lá của Lực).
- `ongtho`: `{ sex: 'm', skin: '#e0b088', hair: '#ececee', style: 'short', shirt: '#24262e', pants: '#24262e', adult: true, moustache: true }` (râu tóc bạc, áo dài the đen).

`luc`, `banam`, `vy`, `thuha`, `hanh`, `lan`, `phong`, `long` dùng hình có sẵn trong `cases/chung.js`.

---

## 3. Bốn phòng (chợ cũ cuối phố Bạch Đằng)

Phòng 20 × 9 ô, đi được từ (1,1) tới (18,7). Mỗi phòng dùng kiểu sàn và tường/xung quanh **do vụ này tự đăng ký** (`tet_…`), nên không trùng nơi nào.

Bản đồ (một vòng khép kín, đúng đường chạy của thủ phạm):
`tt_lane` —(tường trên, rèm bên phải sạp bánh chưng)→ `tt_back` —(tường phải, cửa sau)→ `tt_alley` —(tường phải)→ `tt_flowers` —(tường trái)→ `tt_lane`.
Đường đi của Lực: sau sạp (cắt dây, lấy túi) → qua lớp bột ra cửa sau → ngõ sau (rửa giày ở vòi nước, ném kéo vào xô, giấu túi trong nồi luộc bánh) → chạy qua chợ hoa → vào dãy hàng, hét “Cứu với!”.

### 3.1 `tt_lane` — Tet Market Lane / Dãy hàng chợ Tết (ngoài trời, phòng bắt đầu)
- Sàn `tet_bricks` (gạch đỏ cũ lát ô, vương vài mẩu giấy đỏ, lá dong) · xung quanh `tet_market` (mái tôn, mái bạt của các dãy sạp khác, dây đèn lồng đỏ giăng ngang; băng rôn đỏ chữ vàng HAPPY NEW YEAR treo trên dãy sạp phía dưới).
- Cửa: `{ x: 13, y: 0, to: 'tt_back', tx: 10, ty: 7, label: 'Behind the stall' }` (tấm rèm vải ngay **bên phải** sạp bánh chưng) · `{ x: 19, y: 4, to: 'tt_flowers', tx: 1, ty: 4, label: 'Flower market' }`.
- Đồ đạc (`props`):
  - `tet_bakerystall` — sạp bánh nhỏ của bà Hạnh: bàn phủ khăn kẻ ca-rô, khay bánh mì, bánh bông lan, biển HANH’S BAKERY. Góc trên bên trái (3.8, 1.9), 3.6 × 1.2.
  - `tet_mutstall` — sạp mứt của bà Xuân: hộp đỏ thắt nơ, khay mứt gừng, mứt dừa, cây sào tre dựng cạnh, đèn lồng. Góc trên bên phải (16.4, 1.9), 3.6 × 1.2.
  - `tet_calligraphy` — bàn thấp của ông đồ: giấy đỏ, nghiên mực, bút lông, vài tờ chữ treo trên dây. Góc dưới bên trái (4.2, 6.6), 2.8 × 0.9.
  - `bench` — ghế dài bằng gỗ (15.0, 6.9), 2.4 × 0.7.
  - `tet_kumquat` — cây quất trong chậu, góc dưới bên phải (18.3, 6.8), 1.0 × 0.9.
- Vật/người (things):
  - `tt_stall` — prop `tet_chungstall`, **sạp bánh chưng** của bà Năm: bàn gỗ chất bánh chưng thành chồng, lá dong, lạt đỏ, mái bạt đỏ; trên cột sạp một **cái đinh trống: cái kéo to (quai buộc dây xanh lá) không còn ở đó**. Giữa tường trên (9.4, 2.0), 4.4 × 1.3.
  - `tt_cranething` — prop `tet_crane`, nhãn “Vật nhỏ trên mái lán”: **con hạc giấy trắng nhỏ ở góc phải mái bạt** (vật riêng, ngay bên phải góc mái để bấm vào không bị sạp “giành” mất) (11.95, 0.6), 0.4 × 0.4, when `['!clue:tt_crane']`: biến khỏi mái ngay khi con hạc đã vào sổ tay. Chỉ có idle (cao quá, không với tới); con hạc được khều xuống trong `tt_stall_look`.
  - `tt_hanh` — bà Hạnh (3.0, 3.1), trước sạp bánh.
  - `tt_lan` — Lan (5.2, 3.1), bên phải bà Hạnh.
  - `tt_luc1` — Lực (8.0, 3.2), trước sạp bánh chưng, bên trái (chỉ chương 1).
  - `tt_phong1` — Phong (12.2, 4.6) (chỉ chương 1).
  - `tt_xuan` — bà Xuân (16.4, 3.1), trước sạp mứt.
  - `tt_tho` — ông đồ Thọ (2.0, 6.4), **bên trái** bàn viết chữ.
  - `tt_khoa` — anh Khoa (6.6, 6.5), **bên phải** bàn viết chữ.
  - `tt_luc2` — Lực (13.2, 6.6), **bên trái** ghế dài (chỉ chương 2).
  - `tt_phong2` — Phong (11.4, 5.6), giữa dãy hàng, phía trên bên trái ghế dài (chỉ chương 2).
- Giữ trống ô x 13–14 sát tường trên (lối vào rèm) và ô x 18 quanh y 4 (lối sang chợ hoa).

### 3.2 `tt_back` — Behind the Stall / Phía sau sạp bánh chưng (trong nhà, dưới mái bạt)
- Sàn `tet_planks` (ván gỗ cũ sẫm màu, vài tấm chiếu cói) · tường `tet_tarp` (vách bạt sọc xanh – đỏ, treo những bó lá dong và cuộn lạt), màu tường `#3f6ea8`.
- Cửa: `{ x: 10, y: 8, to: 'tt_lane', tx: 13, ty: 1, label: 'Stall front' }` · `{ x: 19, y: 3, to: 'tt_alley', tx: 1, ty: 3, label: 'Back alley' }` (cửa sau).
- Đồ đạc:
  - `tet_wraptable` — bàn gói bánh: lá dong xếp chồng, khuôn gỗ, lạt, gạo nếp trong rổ. Góc trên bên trái (5.4, 2.0), 3.4 × 1.1.
  - `stool` — ghế đẩu (7.8, 5.3), 0.7 × 0.7 (bà Năm đứng nghỉ cạnh đó).
  - `tet_leaves` — đống lá dong bó, góc dưới bên trái (2.2, 6.6), 1.8 × 1.0.
  - `tet_box` (2.0, 1.7, 1.0, 0.9) và `tet_box` (11.2, 1.7, 1.0, 0.9) — thùng giấy đựng bánh chưng (không dùng `box` chung: nó in chữ OLD CLOTHES).
- Vật (things):
  - `tt_shelf` — prop `tet_shelf`, **kệ hàng gỗ cao** chất thùng bánh chưng; ở tầng trên cùng, bên trái, có một chỗ trống; một sợi dây thừng buộc ở cột kệ bên phải, đầu kia buông thõng (đầu dây cắt phẳng). Tường trên, bên phải (14.6, 2.0), 2.6 × 1.0.
  - `tt_flour` — prop `tet_flour`, **phẳng** (đi qua được), `when: ['flag:intro']`: lớp bột gạo trắng từ chân kệ tới cửa sau, một bao bột bục ở mép trái, **một hàng** dấu giày to đế răng cưa, mũi giày hướng về cửa sau. **(16.4, 3.4), 4.2 × 1.6** (phủ x 14.3–18.5, y 2.6–4.2). Phía trái lớp bột (chỗ bà Năm ngã, quanh x 13) sạch trơn.
  - `tt_nail` — prop `tet_nail`, phẳng: cái đinh đóng trên cột gỗ cạnh cửa sau, không treo gì. (17.4, 0.55), 0.7 × 0.7.
  - `tt_nam` — bà Năm (8.8, 5.0), đứng nghỉ cạnh ghế đẩu, cổ tay phải quấn băng trắng.
- `when: ['flag:intro']` của `tt_flour` là để **phim mở đầu bắt đầu với sàn sạch** (phim vẽ các vật có `prop` thoả điều kiện của một vụ mới tinh); trong phim, lớp bột là vật `flour` hiện ra sau khi thùng hàng rơi.

### 3.3 `tt_alley` — Back Alley / Ngõ sau chợ (ngoài trời)
- Sàn `tet_cement` (nền xi măng xám loang nước, rãnh thoát nước nhỏ) · xung quanh `tet_backyard` (mặt sau các sạp: vách tôn, bạt cũ, két nhựa xếp chồng, dây phơi khăn).
- Cửa: `{ x: 0, y: 3, to: 'tt_back', tx: 18, ty: 3, label: 'Behind the stall' }` · `{ x: 19, y: 4, to: 'tt_flowers', tx: 10, ty: 1, label: 'Flower market' }`.
- Đồ đạc:
  - `tet_trail` — phẳng, chỉ để trang trí: một hàng dấu bột trắng mờ dần từ cửa bên trái tới vòi nước, rồi một hàng dấu giày **ướt** (sẫm màu) từ vòi nước tới cửa bên phải. (10, 3.6), 18 × 4.
  - `tet_leaves` (4.0, 1.6), 1.8 × 1.0.
  - `tet_pot` — nồi luộc bánh chưng to bằng nhôm, nắp đậy, kê trên gạch, củi xếp bên dưới (chưa đốt). (14.2, 1.8), 2.2 × 1.3. **Chỗ Lực giấu túi tiền** (chỉ lộ ra ở cảnh cuối, không bấm được).
  - `tet_box` (2.0, 6.8, 1.0, 0.9), `tet_box` (17.4, 6.8, 1.2, 0.9).
- Vật (things):
  - `tt_tap` — prop `tet_tap`: vòi nước công cộng trên cột, cái xô nhựa xám bên dưới, vũng nước trắng đục. Tường trên (8.6, 1.5), 1.4 × 1.0 — **bên trái nồi luộc bánh**.
- Chương 2, Phong “chạy theo” bạn ra ngõ (nói trong nhịp `tt_tap_look`), nhưng hình của Phong đứng ở dãy hàng (`tt_phong2`). Không cần người đứng ở ngõ.

### 3.4 `tt_flowers` — Flower Market / Chợ hoa (ngoài trời)
- Sàn `tet_petals` (lối gạch xám, cánh đào hồng rơi, lá vàng) · xung quanh `tet_garden` (những hàng đào, mai, quất xếp lớp phía sau, dây đèn lồng đỏ, mấy chiếc xe đạp chở đào).
- Cửa: `{ x: 0, y: 4, to: 'tt_lane', tx: 18, ty: 4, label: 'Market lane' }` · `{ x: 10, y: 0, to: 'tt_alley', tx: 18, ty: 4, label: 'Back alley' }`.
- Đồ đạc: `tet_peach` (3.0, 1.8, 1.6, 1.2) và (6.2, 1.8, 1.6, 1.2) — cây đào hoa hồng trong chậu, **bên trái**; `tet_apricot` (14.0, 1.8, 1.6, 1.2) và (17.0, 1.8, 1.6, 1.2) — cây mai hoa vàng, **bên phải**; `tet_kumquat` (14.6, 5.2, 1.0, 0.9), (3.6, 6.8, 1.0, 0.9), (16.8, 6.8, 1.0, 0.9). **Không đặt gì ở x 8.5–11.5 sát tường trên** (lối xuống từ ngõ sau).
- Người: `tt_vy` — Vy (12.8, 5.0), **bên trái** cây quất nhỏ ở bên phải phòng · `tt_thuha` — chị Thu Hà (5.6, 4.4), bên trái, dưới hàng đào (chỉ chương 2).

### 3.5 Đồ đạc và kiểu mới vụ này tự vẽ (`art.js`)
Đồ (`TT.art.addProps`, tên bắt đầu bằng `tet_`): `tet_chungstall`, `tet_crane` (con hạc trên mái), `tet_bakerystall`, `tet_mutstall`, `tet_calligraphy`, `tet_shelf`, `tet_flour` (phẳng), `tet_nail` (phẳng),
`tet_wraptable`, `tet_leaves`, `tet_tap`, `tet_pot`, `tet_trail` (phẳng), `tet_peach`, `tet_apricot`, `tet_kumquat`; đồ trong phim: `tet_box` (thùng giấy nhỏ),
`tet_moneybag` (túi vải đỏ thêu chữ PHÚC, có quai).
Kiểu (`TT.art.addStyles`): sàn `tet_bricks`, `tet_planks`, `tet_cement`, `tet_petals`; tường `tet_tarp`; xung quanh `tet_market`, `tet_backyard`, `tet_garden`.
Hình manh mối (`TT.art.clues`):
- `tt_watch` — đồng hồ đeo tay cũ dây da nâu, mặt kính có vết nứt, kim chỉ 9:40.
- `tt_rope` — hai đầu dây đặt cạnh nhau: một đầu “dây cũ đứt” xơ tua (mờ, để so sánh) và **đầu dây trên kệ phẳng tắp**, kèm hình cái kéo nhỏ.
- `tt_flour` — lớp bột trắng nhìn từ trên xuống: bên trái chân kệ, bên phải cửa sau, **một hàng** dấu giày to đế răng cưa, mũi giày hướng về cửa sau (ảnh bìa vụ).
- `tt_crane` — hạc giấy trắng, chữ ON mực xanh trên cánh.
- `tt_photo` — ảnh khung trắng, góc ghi 9:40: giữa ảnh là sạp bánh chưng **không có người** trước bàn, mái bạt đỏ **không có hạc**; bên phải là sạp mứt với bà Xuân áo tím và một hàng khách; góc trái là bàn ông đồ với ông Thọ và một anh cao áo khoác xanh dương.
- `tt_scissors` — cái kéo to quai đen buộc sợi dây xanh lá, lưỡi dính bột ướt, đặt cạnh cái xô nước.
- `tt_shoes` — đế đôi giày thể thao trắng to: đường răng cưa ngoằn ngoèo, vệt nước, trong rãnh dính bột trắng.
- `tt_luc` — trang sổ tay của thám tử, chép lời khai của Lực, cạnh đó hình cái mũ lưỡi trai đen.

---

## 4. Phim mở đầu (`C.opening`)

- room `tt_back` · when `['Saturday, 9:40 a.m.', 'Thứ Bảy, 9 giờ 40 sáng, hai ngày trước Tết']` · light 0.15 (dưới mái bạt, hơi tối).
- cast: `banam { x: 10, y: 7.6, dir: 'up' }` · `culprit { x: 16.4, y: 2.2, dir: 'left', hidden: true }` (bóng đen bình thường, nấp bên phải kệ hàng).
- items:
  - `box { prop: 'tet_box', x: 13.8, y: 1.7, w: 0.8, h: 0.6, lift: 1.0 }` (trên tầng cao nhất của kệ, bên trái)
  - `bag { prop: 'tet_moneybag', x: 17.4, y: 1.2, w: 0.45, h: 0.5, lift: 0.9 }` (treo trên cái đinh cạnh cửa sau)
  - `flour { prop: 'tet_flour', x: 16.4, y: 3.4, w: 4.2, h: 1.6, hidden: true }`

| # | Bước | Chữ (EN / VI) |
|---|---|---|
| 1 | line | Two days before Tet. The old market is very busy. / Hai ngày trước Tết. Chợ cũ đông vui tấp nập. |
| 2 | line | Mrs. Nam needs a box of banh chung from the back. / Bà Năm cần lấy một thùng bánh chưng ở phía sau. |
| 3 | walk banam → (10, 5), (13.2, 2.9), tốc độ 1.4 | |
| 4 | face banam `up` | |
| 5 | sfx `tense`; show culprit | |
| 6 | line | Someone is behind the shelf, with a pair of scissors… / Có ai đó nấp sau kệ hàng, tay cầm cái kéo… |
| 7 | sfx `snap` | |
| 8 | together: fall box (13.4, 2.8) · sfx `thud` · shake 0.6 | |
| 9 | show flour | |
| 10 | line | A box falls! Mrs. Nam falls down. / Một thùng hàng rơi xuống! Bà Năm ngã. |
| 11 | walk culprit → (17.2, 1.7), tốc độ 2.0; take culprit bag | |
| 12 | line | The red money bag… / Cái túi tiền màu đỏ… |
| 13 | walk culprit → (17.6, 3.3), (18.8, 3.3), tốc độ 2.6 (đi ngang qua lớp bột) | |
| 14 | hide culprit | |
| 15 | line | Footprints in the white flour… only one way. / Dấu chân trên lớp bột trắng… chỉ đi một chiều. |
| 16 | line | A few minutes later, Mrs. Nam opens her eyes. She is OK. / Vài phút sau, bà Năm mở mắt. Bà không sao. |
| 17 | wait 0.5; clear | |

Dài khoảng 35 giây. **Không câu nào được chứa chuỗi “luc”** (bài kiểm tra so tên thủ phạm, viết thường, với từng câu): vì vậy phim **không được dùng chữ “lucky”** —
viết *The red money bag*, không viết *lucky money bag*. (Chữ tiếng Việt “lúc” có dấu nên không trùng.)

---

## 5. Mở đầu (`C.intro`) — ở `tt_lane`

1. nar: Thứ Bảy, hai ngày trước Tết. Chợ cũ cuối phố Bạch Đằng đông nghịt người đi sắm Tết. Bà Hạnh, bà nội Lan, dựng một sạp bánh nhỏ ở chợ. Bạn và Lan ra phụ bà, tiện thể lấy mười cái bánh chưng nhà Lan đặt ở sạp bà Năm, như năm nào cũng vậy.
2. say lan: **Every year, my family buys ten banh chung from Mrs. Nam. Her banh chung are very good!** / Năm nào nhà tớ cũng mua mười cái bánh chưng của bà Năm. Bánh của bà ngon lắm!
3. vocab `banh_chung`
4. say lan: **Nam can’t come today. He’s at the robot club all morning.** / Hôm nay Nam không đi được. Cả buổi sáng bạn ấy ở câu lạc bộ rô-bốt.
5. say phong: **Hi, detective! Hi, Lan! I love the Tet market. And I love banh chung!** / Chào thám tử! Chào Lan! Tớ mê chợ Tết lắm. Mà tớ mê cả bánh chưng nữa!
6. nar: Đúng lúc ấy, một anh thanh niên cao, áo xanh lá, từ phía chợ hoa chạy vào dãy hàng, vừa chạy vừa hét.
7. say luc: **Help! Help! Mrs. Nam is on the floor!** / Cứu với! Cứu với! Bà Năm ngã rồi!
8. nar: Mọi người chạy qua tấm rèm vào phía sau sạp bánh chưng. Bà Năm nằm trên sàn, mắt nhắm, bên cạnh là một thùng giấy bẹp dúm. Phía bên kia, sàn trắng xoá một lớp bột gạo. Một lúc sau, bà Năm từ từ mở mắt. Cô y tá của chợ chạy tới, băng cổ tay cho bà.
9. say banam: **Oh… my wrist! I’m OK, children. I’m OK.** / Ôi… cổ tay của bà! Bà không sao, các cháu ạ. Bà không sao.
10. vocab `wrist`
11. nar: Bà Năm bị bong gân cổ tay, nhưng không sao cả. Bà đứng nghỉ cạnh chiếc ghế đẩu phía sau sạp. Còn anh thanh niên áo xanh đã quay ra đứng trước sạp, mặt vẫn còn tái mét.
12. say phong: **An accident at the Tet market? Or… on purpose?** / Tai nạn ở chợ Tết á? Hay là… có người cố ý?
13. vocab `accident`, `on_purpose`
14. say lan: **Detective, that boy is Mrs. Nam’s new helper. Talk to him first. He’s in front of the stall.** / Thám tử, anh kia là người phụ bán hàng mới của bà Năm. Cậu hỏi anh ấy trước đi. Anh ấy đang đứng trước sạp.
15. vocab `helper`
16. flag `intro`

---

## 6. Các thứ trong thế giới và các nhịp (beat)

Ký hiệu: **say** người: EN / VI · **nar** lời dẫn · **vocab** · **lesson** · **stmt** lời khai · **clue** manh mối · **doc** tài liệu · **flag**.

### 6.1 `tt_lane` — chương 1

#### `tt_luc1` — npc `luc`, nhãn “Anh Lực” (8.0, 3.2), thing when `['ch=1']`
**Beat `tt_luc_talk`** — when `['ch=1']`
1. nar: Anh Lực cao, tóc dựng đứng, mặc áo phông xanh lá, đi đôi giày thể thao trắng to. Anh nói rất nhanh, tay vẫn còn run.
2. say luc: **I’m Luc. I’m Mrs. Nam’s helper. I’m new here. I’m helping her for Tet.** / Anh là Lực. Anh phụ bán hàng cho bà Năm. Anh mới đến. Anh phụ bà dịp Tết.
3. say luc: **At 9:40 I’m here, at the front of the stall. I’m selling banh chung. Then, BOOM! A big noise from the back!** / Lúc 9 giờ 40 anh đang ở đây, trước sạp. Anh đang bán bánh chưng. Rồi ẦM! Một tiếng động lớn từ phía sau!
4. stmt `luc_front`
5. say luc: **I run in. Mrs. Nam is on the floor. And a man runs out of the back door with her money bag! I run after him, but he’s very fast. I can’t catch him.** / Anh chạy vào. Bà Năm nằm trên sàn. Rồi có một người đàn ông chạy ra cửa sau, cầm theo túi tiền của bà! Anh đuổi theo, nhưng hắn chạy nhanh quá. Anh không đuổi kịp.
6. stmt `luc_chase`
7. **order `tt_o_look`** — Hỏi anh Lực: “Người đàn ông đó trông như thế nào?” → **What does the man look like?**
8. say luc: **He’s tall. He’s wearing a black cap and a dark jacket.** / Hắn cao. Hắn đội mũ lưỡi trai đen và mặc áo khoác tối màu.
9. **mcq nghe `tt_q_cap`** — listen: *He’s wearing a black cap and a dark jacket.* (speaker `luc`; words: helper)
   Q: Nghe anh Lực tả. Người đàn ông mặc gì?
   - ✔ Mũ lưỡi trai đen và áo khoác tối màu.
   - ✘ Mũ lưỡi trai đỏ và áo phông vàng. — *Đó là “cô gái đội mũ đỏ” ở khu vui chơi! Anh Lực nói “a black cap” (mũ đen) và “a dark jacket” (áo khoác tối màu).*
   - ✘ Áo phông xanh lá và giày thể thao trắng. — *Áo xanh lá, giày trắng là quần áo của chính anh Lực. Người đàn ông kia đội “a black cap” và mặc “a dark jacket”.*
10. say phong: **A black cap and a dark jacket? Like Khang! Khang from Mr. Tu’s restaurant!** / Mũ đen, áo khoác tối màu? Giống Khang! Cái gã Khang ở nhà hàng bác Tư!
11. nar: Bạn nhớ lại vụ cầu thang tối: Khang, người làm thuê cho Công ty Quách Phát, cũng đội mũ lưỡi trai đen, mặc áo khoác tối màu, và đã chạy thoát.
12. say me: **Maybe. But let’s look at the back of the stall first.** / Có thể. Nhưng mình xem phía sau sạp trước đã.

idle: say luc: **Poor Mrs. Nam! That man is a bad man!** / Tội nghiệp bà Năm! Gã đó là người xấu!

#### `tt_stall` — prop `tet_chungstall`, nhãn “Sạp bánh chưng” (9.4, 2.0, 4.4 × 1.3)
**Beat `tt_stall_look`** — when `['ch=1', 'beat:tt_nam_talk']`
1. nar: Sạp bánh chưng của bà Năm: bánh xếp thành chồng cao, lá dong xanh mướt, lạt buộc màu đỏ. Trên cột sạp có một cái đinh, nhưng trên đinh chẳng treo gì cả.
2. say luc: **That’s the nail for the big scissors. They have a green string. We cut the strings for the banh chung with them.** / Đó là cái đinh treo cái kéo to. Quai kéo có buộc một sợi dây xanh lá. Bọn anh dùng kéo để cắt lạt buộc bánh chưng.
3. say luc: **The scissors aren’t there? Er… maybe the man in the black cap takes them!** / Cái kéo không có ở đó à? Ờ… có khi gã đội mũ đen lấy mất rồi!
4. nar: Phong ngửa cổ nhìn lên mái lán. Ở góc phải mép tấm bạt đỏ có một vật nhỏ màu trắng, gấp hình con chim.
5. say phong: **Detective! Look up! There’s a paper crane on the roof!** / Thám tử! Nhìn lên kìa! Có một con hạc giấy trên mái!
6. **mcq `tt_q_crane`** (words: banh_chung) — hỏi lúc con hạc còn nằm trên mái.
   Q: Where is the paper crane?
   - ✔ It’s on the roof of the banh chung stall.
   - ✘ It’s in the money bag. — *Túi tiền đã biến mất rồi. Phong nói “on the roof”: con hạc nằm trên mái lán sạp bánh chưng.*
   - ✘ It’s under the shelf. — *Dưới kệ hàng chỉ có bột gạo. Phong nói “on the roof”: con hạc nằm trên mái lán sạp bánh chưng.*
7. say baxuan: **Wait, children. I have a long pole for my lanterns. Here!** / Đợi đã, các cháu. Bà có cây sào dài để treo đèn lồng. Đây!
8. nar: Bà bán mứt ở sạp bên cạnh khều nhẹ một cái. Con hạc giấy trắng rơi xuống tay bạn. Trên cánh hạc có một chữ in hoa viết bằng mực xanh.
9. say me: **The word on it is ON.** / Chữ trên cánh hạc là ON.
10. clue `tt_crane`
11. say lan: **SAVE… THE… OLD… SHOPS… ON… It’s a sentence! Let’s tell Nam. Look, he’s sending a photo.** / SAVE… THE… OLD… SHOPS… ON… Đó là một câu! Mình kể cho Nam đi. Nhìn này, Nam đang gửi ảnh tới.
12. doc `tt_robot`
13. nar: Ảnh Nam gửi vào điện thoại của Lan: cả đội rô-bốt đứng quanh một con rô-bốt nhỏ, góc ảnh ghi 9:50. Cả buổi sáng nay Nam ở câu lạc bộ rô-bốt, cách chợ cả cây số.

idle: nar: Sạp bánh chưng của bà Năm. Bánh xếp thành chồng cao, lá dong xanh mướt.

#### `tt_cranething` — prop `tet_crane`, nhãn “Vật nhỏ trên mái lán” (11.95, 0.6, 0.4 × 0.4), when `['!clue:tt_crane']`
idle: nar: Ở góc phải mép mái lán sạp bánh chưng có một vật nhỏ màu trắng, gấp hình con chim. Cao quá, bạn với không tới. Hãy xem kỹ sạp bánh chưng: biết đâu có ai giúp được.

#### `tt_hanh` — npc `hanh`, nhãn “Bà Hạnh” (3.0, 3.1)
**Beat `tt_hanh_talk`** — when `['ch=1']`
1. nar: Sạp bánh nhỏ của bà Hạnh treo tấm biển HANH’S BAKERY. Bánh mì, bánh bông lan xếp đầy khay. Người qua lại rất đông, nhưng chẳng mấy ai dừng lại.
2. say hanh: **Hello, dear. Thank you for your help today.** / Chào cháu. Cảm ơn cháu hôm nay ra phụ bà.
3. say hanh: **At Tet, people visit their relatives. They should take a gift. But they don’t buy our cakes this year…** / Tết đến, người ta đi thăm họ hàng. Đi thăm thì nên mang theo một món quà. Thế mà năm nay chẳng ai mua bánh của bà…
4. vocab `relative`
5. say lan: **Some people say our cakes are bad. It isn’t true!** / Có người đồn bánh nhà tớ bị hỏng. Không đúng sự thật!
6. say hanh: **A customer tells me: a tall boy in a green shirt says it. Who is he? I don’t know.** / Có một người khách bảo bà: một cậu con trai cao, áo xanh lá nói thế. Cậu ta là ai thì bà không biết.
7. say lan: **Dad says maybe we should sell the shop…** / Bố tớ bảo có khi nhà mình nên bán tiệm…
8. nar: Lan cúi đầu. Bà Hạnh vỗ vai Lan, rồi đưa cho bạn một tờ giấy đỏ: danh sách việc nhà Lan cần làm dịp Tết.
9. say hanh: **Never mind. Tet is coming! Here is my Tet list. Read it, detective.** / Thôi, không sao. Tết sắp đến rồi! Đây là danh sách việc Tết của bà. Cháu đọc đi, thám tử.
10. doc `tt_tetlist`
11. vocab `decorate`, `peach_flower`, `apricot_flower`, `first_footer`
12. lesson `tet`
13. **read `tt_r_tet`** — doc `tt_tetlist` (words: banh_chung, decorate, relative, first_footer, peach_flower)
    - `tt_r1` What should the family do before Tet?
      - ✔ clean the house
      - ✘ sweep the floor on the first day — *Danh sách ghi “Don’t sweep the floor on the first day of Tet”: ngày mùng Một KHÔNG nên quét nhà. Trước Tết thì nên dọn nhà: clean the house.*
      - ✘ break some old cups — *Danh sách ghi “Don’t break things at Tet”: Tết thì đừng làm vỡ đồ. Trước Tết thì nên dọn nhà: clean the house.*
    - `tt_r2` Who is the family’s first-footer this year?
      - ✔ Mr. Tho
      - ✘ Lan — *Lan là người nhà, không phải khách đến xông đất. Danh sách ghi: “Our first-footer this year: Mr. Tho!”*
      - ✘ Mrs. Nam — *Bà Năm là người bán bánh chưng cho nhà Lan. Người xông đất năm nay là ông đồ Thọ (Mr. Tho).*
    - `tt_r3` How many banh chung does the family buy?
      - ✔ ten
      - ✘ two — *Danh sách ghi “Buy ten banh chung from Mrs. Nam”: mười cái.*
      - ✘ twenty — *Danh sách ghi “ten”: mười cái, không phải hai mươi (twenty).*
14. say hanh: **Mr. Tho is kind and happy. A kind first-footer brings good luck!** / Ông Thọ hiền và vui tính. Người xông đất hiền lành thì mang lại may mắn!

idle: say hanh: **Please try a cake, dear. They’re very good, I promise!** / Cháu ăn thử một cái bánh đi. Ngon lắm, bà hứa đấy!

#### `tt_lan` — npc `lan`, nhãn “Lan” (5.2, 3.1)
idle: say lan: **The flower market is on the right. The back of Mrs. Nam’s stall is behind that curtain.** / Chợ hoa ở bên phải. Còn phía sau sạp bà Năm thì đi qua tấm rèm kia.

#### `tt_xuan` — npc `baxuan`, nhãn “Bà Xuân bán mứt” (16.4, 3.1)
**Beat `tt_xuan_talk`** — when `['ch=1', 'clue:tt_rope']` (Phong thấy kéo là nhảy dựng lên, nên phải xem sợi dây bị cắt trước)
1. nar: Sạp bên cạnh bán mứt Tết: mứt gừng, mứt dừa, mứt bí, xếp trong những hộp đỏ thắt nơ. Bà chủ sạp đi đôi guốc gỗ kêu lộc cộc, tay cầm một cái kéo nhỏ buộc dải ruy băng đỏ.
2. say baxuan: **I’m Mrs. Xuan. Oh, poor Nam! We argue every day, you know. Her stall is bigger than my stall!** / Bà là bà Xuân. Ôi, tội nghiệp bà Năm! Ngày nào bọn bà cũng cãi nhau đấy, biết không. Sạp của bà ấy to hơn sạp của bà!
3. say phong: **Scissors! She has scissors! And she wants Mrs. Nam’s place! It’s her!** / Kéo! Bà ấy cầm kéo! Lại còn muốn chỗ của bà Năm! Chính là bà ấy!
4. say baxuan: **These? They’re my little scissors. I cut red ribbons for my boxes. Look!** / Cái này á? Đây là cái kéo nhỏ của bà. Bà cắt ruy băng đỏ cho mấy hộp mứt. Nhìn này!
5. **mcq `tt_q_ribbon`** (words: scissors)
   Q: Bà Xuân dùng cái kéo nhỏ của bà để làm gì?
   - ✔ She cuts red ribbons for her boxes.
   - ✘ She cuts the strings for banh chung. — *Cắt lạt bánh chưng là việc của cái kéo to ở sạp bà Năm. Kéo nhỏ của bà Xuân dùng để cắt ruy băng đỏ (red ribbons).*
   - ✘ She cuts paper cranes. — *Bà Xuân không nói gì về hạc giấy. Bà cắt ruy băng đỏ cho các hộp mứt.*
6. say baxuan: **And at Tet, I never sweep my floor on the first day. You shouldn’t sweep the floor at Tet. Your good luck goes out with the dust!** / Mà Tết nhất, ngày mùng Một bà không bao giờ quét nhà. Tết thì không nên quét nhà. Quét là may mắn bay đi theo bụi đấy!
7. **order `tt_o_sweep`** — Xếp thành câu: “Tết thì không nên quét nhà.” → **You shouldn’t sweep the floor at Tet.** · also: *At Tet, you shouldn’t sweep the floor.* (cùng đúng các chữ ấy)
8. say baxuan: **Every week something bad happens here: a table breaks, a bag goes missing… Some people want us to go. Look at this notice!** / Tuần nào ở đây cũng có chuyện xui: hôm thì gãy cái bàn, hôm thì mất cái túi… Có người muốn bọn bà dọn đi. Cháu xem tờ thông báo này!
9. doc `tt_notice`
10. say baxuan: **Nam says no. I say no too! This is our market.** / Bà Năm nói không. Bà cũng nói không! Đây là chợ của bọn bà.
11. say baxuan: **At 9:40 I’m very busy. There are a lot of customers at my stall. Then, at 9:45, Luc runs into the lane from the flower market. He shouts: Help!** / Lúc 9 giờ 40 bà bận tối mắt. Sạp bà đông khách lắm. Rồi 9 giờ 45, thằng Lực từ phía chợ hoa chạy vào, hét: Cứu với!
12. stmt `xuan_luc`
13. nar: Bạn nhìn đôi guốc gỗ của bà Xuân: đế guốc nhỏ, phẳng, kêu lộc cộc mỗi bước. Bạn ghi lại vào sổ tay.

idle: say baxuan: **Ginger sweets! Coconut sweets! Good for Tet!** / Mứt gừng đây! Mứt dừa đây! Ăn Tết ngon lắm!

#### `tt_khoa` — npc `khoa`, nhãn “Anh Khoa” (6.6, 6.5)
**Beat `tt_khoa_talk`** — when `['ch=1', 'beat:tt_nam_talk']`
1. nar: Một anh trai cao, mặc áo khoác xanh dương, đứng cạnh bàn ông đồ, tay cầm một cuộn giấy đỏ. Mặt anh hơi phụng phịu.
2. say khoa: **I’m Khoa. Mrs. Nam is my grandma. Is she OK?** / Anh là Khoa. Bà Năm là bà nội anh. Bà có sao không?
3. say me: **She’s OK. But her lucky money bag isn’t there.** / Bà không sao. Nhưng túi tiền lì xì của bà không còn nữa.
4. say khoa: **Her lucky money? Oh no… At 9:20 I ask Grandma for my lucky money. I want a guitar. She says no.** / Tiền lì xì của bà á? Ôi không… Lúc 9 giờ 20 anh xin bà tiền lì xì. Anh muốn mua một cây đàn ghi-ta. Bà bảo không.
5. stmt `khoa_money`
6. say khoa: **At Tet, children get lucky money from their grandparents, in red envelopes. Not before Tet.** / Tết đến, trẻ con được ông bà lì xì, trong những phong bao đỏ. Chứ không phải trước Tết.
7. **mcq nghe `tt_q_khoa`** — listen: *At Tet, children get lucky money from their grandparents, in red envelopes.* (speaker `khoa`; words: lucky_money)
   Q: Nghe anh Khoa. Dịp Tết, trẻ con nhận tiền lì xì từ ai?
   - ✔ Từ ông bà, trong những phong bao đỏ.
   - ✘ Từ người bán hàng ở chợ. — *Khoa nói “from their grandparents”: từ ông bà.*
   - ✘ Từ bạn cùng lớp. — *Khoa nói “from their grandparents”: từ ông bà, trong phong bao đỏ (red envelopes).*
8. say phong: **Aha! He wants the money! And look, he’s tall, and he has big trainers!** / A ha! Anh ấy muốn có tiền! Mà nhìn kìa, anh ấy cao, lại đi giày thể thao to nữa!
9. say khoa: **Hey! Grandma says: you shouldn’t ask for lucky money before Tet. And she’s right.** / Này! Bà anh bảo: không nên xin tiền lì xì trước Tết. Mà bà nói đúng.
10. lesson `should`
11. **fill `tt_f_should`** — `Children ___ ask for lucky money before Tet.` · đáp án `shouldn’t` (nhận cả `shouldn't`, `should not`) · lựa chọn shouldn’t / should / aren’t (words: lucky_money)
    why: *Xin tiền lì xì trước Tết là không hay, nên dùng “shouldn’t” (không nên). “should” là nên. “aren’t” không đứng trước động từ “ask” được.*
12. say khoa: **After that, I sit with Mr. Tho at the calligraphy stall. He’s writing a word for me.** / Sau đó anh ngồi với ông đồ Thọ ở chỗ viết chữ. Ông đang viết chữ cho anh.
13. nar: Bạn liếc xuống chân anh Khoa. Đôi giày thể thao to thật, nhưng đế giày có những vòng tròn nhỏ.

idle: say khoa: **Grandma is strong. She always says: no problem!** / Bà anh khoẻ lắm. Lúc nào bà cũng bảo: không sao!

#### `tt_tho` — npc `ongtho`, nhãn “Ông đồ Thọ” (2.0, 6.4)
(Nhịp ở chương 2, xem 6.5.)
idle: say ongtho: **Happy New Year, young detective!** / Chúc mừng năm mới, thám tử nhỏ!

#### `tt_phong1` — npc `phong`, nhãn “Phong” (12.2, 4.6), thing when `['ch=1']`
idle: say phong: **I want to find the thief first. And then… some banh chung!** / Tớ muốn tìm ra kẻ trộm trước. Rồi sau đó… ăn bánh chưng!

### 6.2 `tt_back` — chương 1

#### `tt_nam` — npc `banam`, nhãn “Bà Năm” (8.8, 5.0)
**Beat `tt_nam_talk`** — when `['ch=1', 'beat:tt_luc_talk']`
1. nar: Bà Năm đứng cạnh chiếc ghế đẩu, cổ tay phải quấn băng trắng. Bà đã tỉnh hẳn, mắt vẫn sáng và giọng vẫn sang sảng.
2. say banam: **I’m OK, children. Only my wrist hurts a little.** / Bà không sao, các cháu ạ. Chỉ hơi đau cổ tay thôi.
3. say banam: **Look at my watch. It stops at 9:40. That’s the time of the fall.** / Nhìn đồng hồ của bà này. Nó dừng ở 9 giờ 40. Đó là lúc bà bị ngã.
4. **mcq ảnh `tt_q_watch`** — art: `tt_watch` (words: wrist)
   Q: Nhìn chiếc đồng hồ trên cổ tay bà Năm. Câu nào đúng?
   - ✔ It stops at 9:40.
   - ✘ It stops at 9:00. — *9 giờ là lúc bà Năm và anh Lực mở sạp. Kim đồng hồ dừng ở 9 giờ 40 (9:40).*
   - ✘ It stops at 10:40. — *Kim ngắn mới gần tới số 10, kim dài chỉ số 8: đó là 9 giờ 40, còn hai mươi phút nữa mới tới 10 giờ.*
5. clue `tt_watch`
6. say banam: **Luc and I open the stall at 9:00. At 9:40 I come to the back for a box of banh chung. It’s for Grandma Hanh.** / Bà với thằng Lực mở sạp lúc 9 giờ. 9 giờ 40 bà vào phía sau lấy một thùng bánh chưng. Thùng bánh cho bà Hạnh đấy.
7. stmt `nam_time`
8. say banam: **Then a box falls on me. And now… my lucky money bag isn’t on its nail!** / Rồi một thùng hàng rơi trúng bà. Giờ thì… túi tiền lì xì của bà không còn trên cái đinh nữa!
9. vocab `lucky_money`
10. say banam: **There is some money in it for my grandchildren. Red envelopes for Tet.** / Trong túi có ít tiền cho các cháu của bà. Những phong bao đỏ để mừng tuổi ngày Tết.
11. lesson `someany`
12. **fill `tt_f_some`** — `There is ___ lucky money in the bag.` · đáp án `some` · lựa chọn some / any / many (words: lucky_money)
    why: *Câu khẳng định dùng “some”: There is some money. “any” dùng trong câu phủ định và câu hỏi. “many” chỉ đi với thứ đếm được (many boxes), còn tiền (money) thì không đếm được.*
13. say banam: **An accident? No! My boxes never fall. I tie the rope every morning, and it’s a new rope.** / Tai nạn á? Không đời nào! Thùng hàng của bà chưa bao giờ rơi. Sáng nào bà cũng buộc dây, mà dây còn mới.
14. say banam: **Some people want my stall to go. A big company wants this old market. I say no! My family sells banh chung here. Forty years!** / Có người muốn sạp của bà dọn đi. Một công ty lớn muốn khu chợ cũ này. Bà nói không! Nhà bà bán bánh chưng ở đây. Bốn mươi năm rồi!
15. say phong: **Accident or on purpose… Let’s look at the shelf and the floor!** / Tai nạn hay cố ý… Mình xem kệ hàng và sàn nhà đi!

idle: say banam: **Don’t worry about me. I’m a strong old woman!** / Đừng lo cho bà. Bà già này khoẻ lắm!

#### `tt_shelf` — prop `tet_shelf`, nhãn “Kệ hàng” (14.6, 2.0, 2.6 × 1.0)
**Beat `tt_shelf_look`** — when `['ch=1', 'beat:tt_nam_talk']`
1. nar: Kệ gỗ cao sát mái bạt, xếp đầy thùng giấy đựng bánh chưng. Một sợi dây thừng vẫn buộc ở cột kệ, đầu kia buông thõng. Tầng trên cùng có một chỗ trống: thùng hàng rơi từ đó.
2. vocab `rope`
3. say me: **Look at the end of the rope. It’s straight and clean.** / Nhìn đầu sợi dây này. Nó thẳng và gọn.
4. nar: Một sợi dây cũ bị đứt thì đầu dây sẽ xơ ra, tua rua. Đầu dây này thì phẳng tắp, như vừa bị kéo cắt một nhát.
5. vocab `scissors`
6. **mcq `tt_q_rope`** (words: rope, scissors)
   Q: Đầu sợi dây thẳng và gọn. Điều đó cho thám tử biết gì?
   - ✔ Someone cuts the rope with scissors.
   - ✘ The rope is very old. — *Bà Năm nói dây còn mới. Dây cũ bị đứt thì đầu dây xơ ra, không thẳng và gọn như thế này.*
   - ✘ A cat bites the rope. — *Mèo cắn thì đầu dây sẽ nham nhở. Đầu dây thẳng và gọn là do bị kéo cắt.*
7. **write `tt_w_cut`** — Ghi vào sổ tay. Viết câu: “Có người cắt sợi dây.” (words: rope)
   model: **Someone cuts the rope.**
   accepted:
   - `{Someone|Somebody|A person} cuts the rope{| with scissors| with {the|her|Mrs. Nam’s}{| big} scissors| with a pair of scissors| on purpose}.` · `{Someone|Somebody} cuts it{| with scissors| on purpose}.`
   - `{Someone|Somebody} cuts it{| with scissors}.`
8. clue `tt_rope`

idle: nar: Kệ hàng cao xếp đầy thùng bánh chưng. Tầng trên cùng có một chỗ trống.

#### `tt_flour` — prop `tet_flour` (phẳng), nhãn “Bột gạo trên sàn” (16.4, 3.4, 4.2 × 1.6), thing when `['flag:intro']`
**Beat `tt_flour_look`** — when `['ch=1', 'beat:tt_nam_talk']`
1. nar: Dưới chân kệ, một bao bột gạo bị bục. Bột trắng phủ kín một khoảng sàn từ chân kệ tới tận cửa sau. Trên lớp bột có một hàng dấu chân.
2. vocab `rice_flour`, `footprint`
3. say me: **There are some footprints in the rice flour. They go from the shelf to the back door.** / Có mấy dấu chân trên lớp bột gạo. Chúng đi từ chân kệ ra tới cửa sau.
4. nar: Dấu giày to, đế có những đường răng cưa. Mũi giày nào cũng hướng về phía cửa sau. Không có dấu nào đi ngược lại. Phía trước, chỗ bà Năm ngã, sàn sạch trơn: không có hạt bột nào, cũng không có dấu chân nào.
5. **mcq ảnh `tt_q_prints`** — art: `tt_flour` (words: footprint, rice_flour)
   Q: Nhìn kỹ lớp bột trên sàn. Câu nào đúng?
   - ✔ There is only one line of footprints. It goes from the shelf to the back door.
   - ✘ There are two lines of footprints. — *Đếm lại xem: trên lớp bột chỉ có MỘT hàng dấu chân thôi.*
   - ✘ The footprints go from the back door to the shelf. — *Nhìn mũi giày: dấu nào cũng hướng về cửa sau. Người đó đi TỪ chân kệ RA cửa sau, không phải đi vào.*
6. **fill `tt_f_any`** — `There aren’t ___ footprints near the front.` · đáp án `any` · lựa chọn any / some / a (words: footprint)
   why: *Câu phủ định (aren’t) dùng “any”: There aren’t any footprints. “some” dùng trong câu khẳng định. “a” không đi với danh từ số nhiều như footprints.*
7. say me: **Someone is next to the shelf at 9:40. Then this person walks out of the back door, over the flour.** / Lúc 9 giờ 40 có người đứng ngay cạnh kệ. Rồi người đó đi qua lớp bột, ra cửa sau.
8. say phong: **And this person doesn’t help Mrs. Nam. Not nice!** / Mà người đó còn chẳng đỡ bà Năm dậy. Tệ thật!
9. clue `tt_flour`

idle: nar: Lớp bột gạo trắng trên sàn, với một hàng dấu giày đế răng cưa đi ra cửa sau.

#### `tt_nail` — prop `tet_nail` (phẳng), nhãn “Cái đinh treo túi tiền” (17.4, 0.55, 0.7 × 0.7)
idle: nar: Một cái đinh đóng trên cột gỗ cạnh cửa sau. Mọi ngày, túi tiền lì xì màu đỏ của bà Năm treo ở đây. Giờ chỉ còn cái đinh trống.

### 6.3 `tt_alley` — chương 2

#### `tt_tap` — prop `tet_tap`, nhãn “Vòi nước” (8.6, 1.5, 1.4 × 1.0)
**Beat `tt_tap_look`** — when `['ch>=2']`
1. nar: Bạn và Phong theo hàng dấu chân ra cửa sau. Ngoài ngõ, dấu bột trắng mờ dần, mờ dần… rồi dừng lại ở vòi nước công cộng.
2. vocab `tap`
3. nar: Dưới vòi nước là một vũng nước trắng đục như nước vo gạo. Từ vòi nước, một hàng dấu giày ướt đi tiếp về phía chợ hoa.
4. vocab `wet`
5. **mcq `tt_q_tap`** (words: tap, wet, rice_flour)
   Q: Nước dưới vòi trắng đục, rồi có một hàng dấu giày ướt đi tiếp. Ở đây đã có chuyện gì?
   - ✔ Someone washes the flour off their shoes at the tap.
   - ✘ Someone washes some banh chung at the tap. — *Bánh chưng gói trong lá dong, ai lại đem rửa! Nước trắng đục là bột gạo trôi ra từ đế giày.*
   - ✘ It’s raining in the alley. — *Trời đang nắng ráo. Chỉ có chỗ dưới vòi nước và hàng dấu giày là ướt.*
6. say phong: **Detective! Look in the bucket! There’s something in the water!** / Thám tử! Nhìn trong xô kìa! Có cái gì trong nước!
7. nar: Phong thò tay vào cái xô dưới vòi nước và lôi ra một cái kéo to. Quai kéo buộc một sợi dây xanh lá, lưỡi kéo dính bột gạo ướt.
8. **mcq `tt_q_scissors`** (words: scissors)
   Q: Cái kéo to có buộc một sợi dây xanh lá. Đó là kéo của ai?
   - ✔ They’re Mrs. Nam’s big scissors, from the front of her stall.
   - ✘ They’re Mrs. Xuan’s scissors. — *Kéo của bà Xuân nhỏ xíu, buộc ruy băng đỏ. Cái kéo này to, buộc dây xanh lá: anh Lực nói kéo to của sạp bà Năm có sợi dây xanh lá.*
   - ✘ They’re Mr. Tho’s scissors. — *Ông đồ dùng bút lông và giấy đỏ, đâu cần kéo to. Sợi dây xanh lá cho biết đây là kéo của sạp bà Năm.*
9. clue `tt_scissors`
10. say phong: **They’re from Mrs. Nam’s stall! The thief knows the stall very well!** / Kéo của chính sạp bà Năm! Kẻ gian biết rất rõ cái sạp này!
11. say me: **And the wet footprints go to the flower market. Let’s go!** / Còn dấu giày ướt thì đi về phía chợ hoa. Đi thôi!

idle: nar: Vòi nước công cộng của chợ. Người bán hàng hay ra đây rửa tay, rửa lá dong.
*(Idle hiện được cả ở chương 1, nên không nói gì về cái kéo; hàng dấu chân trên nền thì vẽ sẵn.)*

### 6.4 `tt_flowers`

#### `tt_vy` — npc `vy`, nhãn “Vy” (12.8, 5.0)
**Beat `tt_vy_talk`** — when `['ch>=2', 'clue:tt_scissors']`
1. nar: Vy, bạn lớp 6B, đứng cạnh một cây quất nhỏ, tay ôm một cành đào hồng. Bố mẹ Vy đang chọn cây ở hàng bên cạnh. Bố Vy, một người đàn ông mặc vest xám, đang nghe điện thoại.
2. say me: **Hi, Vy! Are you here with your family?** / Chào Vy! Bạn đi chợ cùng gia đình à?
3. say vy: **Yes. We’re buying a peach branch… and a kumquat tree.** / Ừ. Nhà tớ đang mua một cành đào… và một cây quất.
4. say phong: **Peach flowers are pink. In the North, people love peach flowers at Tet. In the South, they love yellow apricot flowers.** / Hoa đào màu hồng. Ở miền Bắc, Tết người ta thích hoa đào. Còn ở miền Nam thì thích hoa mai vàng.
5. say me: **Vy, there are some wet footprints here. Do you see anybody?** / Vy ơi, ở đây có mấy dấu giày ướt. Bạn có thấy ai không?
6. nar: Vy im lặng một lúc lâu. Rồi bạn ấy nói rất khẽ, mắt nhìn xuống cành đào.
7. say vy: **At about 9:45 a tall boy runs past the peach trees… to the lane. His shoes are wet. I can’t see his face.** / Khoảng 9 giờ 45 có một anh cao chạy qua hàng đào… về phía dãy hàng. Giày anh ấy ướt. Tớ không thấy mặt.
8. stmt `vy_wet`
9. **mcq nghe `tt_q_vy`** — listen: *A tall boy runs past the peach trees. His shoes are wet.* (speaker `vy`; words: wet, peach_flower)
   Q: Nghe Vy kể. Vy thấy gì?
   - ✔ Một anh cao chạy qua hàng đào, giày ướt.
   - ✘ Một người đàn ông đội mũ đen chạy qua. — *Vy không nói gì về mũ đen. Vy nói “a tall boy” (một anh cao) và “His shoes are wet” (giày anh ấy ướt).*
   - ✘ Một anh cao đang mua hoa đào. — *Anh ấy không mua hoa: anh ấy chạy qua (runs past) hàng đào, giày ướt.*
10. say phong: **Thank you, Vy! You’re a good witness!** / Cảm ơn Vy! Bạn là nhân chứng giỏi đấy!
11. nar: Vy khẽ mỉm cười, rồi quay về phía bố mẹ.

idle: nar: Vy đứng lặng bên cây quất, tay ôm cành đào hồng. Bạn ấy khẽ gật đầu chào bạn.

#### `tt_thuha` — npc `thuha`, nhãn “Chị Thu Hà” (5.6, 4.4), thing when `['ch>=2']`
**Beat `tt_thuha_talk`** — when `['ch>=2']`
1. say thuha: **Hi, detective! I’m writing a story about the Tet market. Look at my photos!** / Chào thám tử! Chị đang viết bài về chợ Tết. Xem ảnh của chị này!
2. say me: **Thu Ha, are you at Mrs. Nam’s stall this morning?** / Chị Thu Hà, sáng nay chị có ở sạp bà Năm không?
3. say thuha: **Yes! At 9:40 I want some banh chung. But there isn’t anybody at the stall. I take a photo. Then, BOOM! A big noise from the back!** / Có! 9 giờ 40 chị định mua bánh chưng. Nhưng ở sạp chẳng có ai cả. Chị chụp một tấm ảnh. Rồi ẦM! Một tiếng động lớn từ phía sau!
4. stmt `thuha_boom`
5. **mcq ảnh `tt_q_photo`** — art: `tt_photo`
   Q: Nhìn ảnh chị Thu Hà chụp lúc 9:40. Câu nào đúng?
   - ✔ Nobody is at the front of the banh chung stall.
   - ✘ Luc is selling banh chung at the front. — *Nhìn lại ảnh: phía trước sạp bánh chưng không có ai cả. Không thấy anh Lực đâu.*
   - ✘ Mrs. Xuan isn’t at her stall. — *Bà Xuân đang ở sạp mứt của mình, bán cho rất nhiều khách (a lot of customers).*
6. clue `tt_photo`
7. **contra `tt_contra_front`**
   q: Một lời khai không đúng với bức ảnh. Chọn lời khai đó và chứng cứ bác bỏ nó.
   stmts: `luc_front`, `khoa_money`, `xuan_luc`, `nam_time` · evid: `tt_photo`, `tt_watch`, `tt_rope`, `tt_flour`
   stmt: `luc_front` · ev: `tt_photo`
   why: *Anh Lực nói lúc 9 giờ 40 anh đang đứng bán hàng trước sạp. Nhưng ảnh chị Thu Hà chụp đúng 9 giờ 40, ngay trước tiếng ẦM: trước sạp không có ai cả!*
8. flag `front_lie`
9. say phong: **Look! In the photo, Mrs. Xuan is busy with her customers. And Khoa is with Mr. Tho!** / Nhìn kìa! Trong ảnh, bà Xuân đang bận bán cho khách. Còn anh Khoa thì đang ngồi với ông đồ Thọ!
10. say phong: **And… there isn’t a paper crane on the roof at 9:40!** / Mà… lúc 9 giờ 40 trên mái lán chưa có con hạc giấy nào!
11. say thuha: **A paper crane? Show me!** / Hạc giấy á? Cho chị xem với!
12. nar: Chị Thu Hà ngắm con hạc chữ ON rất lâu, rồi chụp lại một tấm. Vậy là con hạc được đặt lên mái lán **sau** 9 giờ 40, lúc mọi người đang chạy vào đỡ bà Năm.

idle: say thuha: **Peach flowers, apricot flowers, kumquat trees… The Tet market is beautiful!** / Hoa đào, hoa mai, cây quất… Chợ Tết đẹp quá!

### 6.5 `tt_lane` — chương 2

#### `tt_tho` — npc `ongtho`, nhãn “Ông đồ Thọ” (2.0, 6.4)
**Beat `tt_tho_talk`** — when `['ch>=2', 'beat:tt_khoa_talk']`
1. nar: Ông đồ râu tóc bạc phơ, mặc áo dài the đen, đứng bên chiếc bàn thấp trải giấy đỏ, tay cầm ngọn bút lông còn ướt mực.
2. say ongtho: **Good morning, young detective. At Tet, people ask me for a word. A word is a wish.** / Chào cháu, thám tử nhỏ. Tết đến, người ta xin ông một chữ. Mỗi chữ là một lời chúc.
3. vocab `wish`
4. say ongtho: **This word is PHUC. It means happiness. It’s a good wish for Tet.** / Chữ này là PHÚC. Nghĩa là hạnh phúc. Đó là một lời chúc tốt lành dịp Tết.
5. **mcq `tt_q_phuc`** (words: wish)
   Q: Ông đồ nói: “A word is a wish.” Người ta xin chữ dịp Tết để làm gì?
   - ✔ Để có một lời chúc tốt lành cho năm mới.
   - ✘ Để học viết chữ cho nhanh. — *Ông đồ nói mỗi chữ là một lời chúc (a wish), như chữ PHÚC là hạnh phúc.*
   - ✘ Để gói bánh chưng. — *Gói bánh chưng thì dùng lá dong và lạt. Chữ ông đồ viết là lời chúc (a wish) cho năm mới.*
6. say me: **Mr. Tho, the tall boy in the blue jacket… where is he at 9:40?** / Ông ơi, anh con trai cao mặc áo khoác xanh dương… lúc 9 giờ 40 anh ấy ở đâu ạ?
7. say ongtho: **Khoa? He sits here with me from 9:30 to 10:00. A big word takes a long time. He wants PHUC for his grandma. A good boy!** / Khoa à? Nó ngồi đây với ông từ 9 giờ 30 tới 10 giờ. Một chữ to phải viết lâu lắm. Nó xin chữ PHÚC để tặng bà nội. Thằng bé ngoan lắm!
8. stmt `tho_khoa`
9. say phong: **Oh. A word for his grandma… not her money. Sorry, Khoa.** / Ơ. Xin chữ tặng bà… chứ đâu phải lấy tiền của bà. Xin lỗi anh Khoa.
10. **write `tt_w_khoa`** — Ghi vào sổ tay. Viết câu: “Khoa không phải là kẻ trộm.”
    model: **Khoa isn’t the thief.**
    accepted:
    - `{Khoa|He}{ is not| isn’t|’s not} {the|a} thief{| here}.`

idle: (như ở 6.1) say ongtho: **Happy New Year, young detective!** / Chúc mừng năm mới, thám tử nhỏ!

#### `tt_luc2` — npc `luc`, nhãn “Anh Lực” (13.2, 6.6), thing when `['ch>=2']`
**Beat `tt_luc_shoes`** — when `['ch>=2', 'clue:tt_scissors', 'flag:front_lie', 'beat:tt_vy_talk']`
1. nar: Anh Lực đứng cạnh chiếc ghế dài cuối dãy hàng. Trời nắng ráo, đất khô cong. Nhưng đôi giày thể thao trắng của anh thì ướt sũng.
2. say me: **Your shoes are wet, Luc.** / Giày của anh ướt nhẹp kìa, anh Lực.
3. say luc: **Er… yes. I… I wash them. There’s some mud on them.** / Ờ… ừ. Anh… anh rửa giày. Giày dính ít bùn.
4. nar: Bạn nhìn đế giày của anh Lực: những đường răng cưa ngoằn ngoèo. Trong các rãnh vẫn còn dính mấy vệt trắng.
5. **mcq ảnh `tt_q_shoes`** — art: `tt_shoes` (words: wet, rice_flour)
   Q: Nhìn đế giày của anh Lực. Câu nào đúng?
   - ✔ They’re wet, and there’s some white flour in the zigzag lines.
   - ✘ There’s some mud on them. — *Trời nắng, đất khô, đâu có bùn. Thứ màu trắng trong rãnh đế giày là bột (flour), không phải bùn (mud).*
   - ✘ They’re dry and clean. — *Giày đang ướt (wet), và trong các rãnh vẫn còn bột trắng.*
6. clue `tt_shoes`
7. say phong: **Zigzag lines! Like the footprints in the flour!** / Đường răng cưa! Giống hệt dấu chân trên bột!
8. say luc: **Flour? Yes! I run after the man, out of the back door. There’s flour on the floor. That’s all!** / Bột á? Đúng rồi! Anh đuổi theo gã kia, chạy ra cửa sau. Trên sàn có bột. Thế thôi!
9. **contra `tt_contra_chase`**
   q: Anh Lực nói anh đuổi theo một người đàn ông ra cửa sau. Chọn lời khai không đúng sự thật và chứng cứ bác bỏ nó.
   stmts: `luc_chase`, `xuan_luc`, `vy_wet`, `thuha_boom` · evid: `tt_flour`, `tt_shoes`, `tt_photo`, `tt_scissors`, `tt_rope`
   stmt: `luc_chase` · ev: `tt_flour`
   why: *Nếu một người đàn ông chạy ra cửa sau rồi anh Lực đuổi theo, thì trên lớp bột phải có HAI hàng dấu chân. Nhưng trên bột chỉ có MỘT hàng, và đó là dấu giày đế răng cưa, giống hệt giày của anh Lực. Chẳng có người đàn ông nào cả!*
10. say luc: **I… I…** / Anh… anh…
11. nar: Anh Lực cúi gằm mặt, hai tay bấu chặt vào đầu gối, không nói thêm được câu nào.
12. flag `luc_lie`

idle: say luc: **Mrs. Nam is OK now. That’s good.** / Bà Năm ổn rồi. May quá.

#### `tt_phong2` — npc `phong`, nhãn “Phong” (11.4, 5.6), thing when `['ch>=2']`
**Beat `tt_phong_time`** — when `['ch>=2', 'flag:luc_lie']`
1. say phong: **Wait, detective. Let’s put the morning in order. You and me!** / Khoan đã, thám tử. Mình xếp lại buổi sáng theo thứ tự đi. Cậu với tớ!
2. **timeline `tt_time`**
   - `9:00` — Mrs. Nam and Luc open the stall.
   - `9:20` — Khoa asks his grandma for lucky money.
   - `9:40` — A box falls on Mrs. Nam. Nobody is at the front of the stall.
   - `9:45` — Luc runs into the lane from the flower market.
   *(Sổ tay có giờ cho cả bốn: lời bà Năm `nam_time` 9:00 và 9:40, lời anh Khoa `khoa_money` 9:20, đồng hồ `tt_watch` và ảnh `tt_photo` 9:40, lời bà Xuân `xuan_luc` và lời Vy `vy_wet` 9:45.)*
3. say phong: **One line of footprints, wet shoes, nobody at the front… It’s all one person!** / Một hàng dấu chân, đôi giày ướt, trước sạp không có ai… Tất cả chỉ là một người!
4. say me: **Let’s call everybody, Phong.** / Gọi mọi người lại đi, Phong.
5. flag `timeline`

idle: say phong: **We’re a good team, you know. Maybe we need a team name!** / Mình là một đội ăn ý đấy, biết không. Có khi phải đặt tên cho đội!

---

## 7. Lời khai (`C.statements`)

| Mã | Ai | EN | VI |
|---|---|---|---|
| `luc_front` | luc | At 9:40 I’m at the front of the stall. I’m selling banh chung. | Lúc 9 giờ 40 anh đang ở trước sạp, đang bán bánh chưng. |
| `luc_chase` | luc | A man in a black cap runs out of the back door with the money bag. I run after him, but I can’t catch him. | Một người đàn ông đội mũ đen chạy ra cửa sau, cầm theo túi tiền. Anh đuổi theo nhưng không kịp. |
| `nam_time` | banam | Luc and I open the stall at 9:00. At 9:40 I come to the back for a box of banh chung. | Bà với Lực mở sạp lúc 9 giờ. 9 giờ 40 bà vào phía sau lấy một thùng bánh chưng. |
| `khoa_money` | khoa | At 9:20 I ask Grandma for my lucky money. She says no. | Lúc 9 giờ 20 anh xin bà tiền lì xì. Bà bảo không. |
| `xuan_luc` | baxuan | At 9:40 there are a lot of customers at my stall. At 9:45 Luc runs into the lane from the flower market and shouts: Help! | Lúc 9 giờ 40 sạp bà rất đông khách. 9 giờ 45 Lực từ phía chợ hoa chạy vào dãy hàng, hét: Cứu với! |
| `vy_wet` | vy | At about 9:45 a tall boy runs past the peach trees to the lane. His shoes are wet. | Khoảng 9 giờ 45 có một anh cao chạy qua hàng đào về phía dãy hàng. Giày anh ấy ướt. |
| `thuha_boom` | thuha | At 9:40 there isn’t anybody at the stall. I take a photo. Then, BOOM! A big noise from the back. | Lúc 9 giờ 40 ở sạp không có ai. Chị chụp một tấm ảnh. Rồi ẦM! Một tiếng động lớn từ phía sau. |
| `tho_khoa` | ongtho | Khoa sits here with me from 9:30 to 10:00. I write PHUC for his grandma. | Khoa ngồi đây với ông từ 9 giờ 30 tới 10 giờ. Ông viết chữ PHÚC cho bà nội nó. |

---

## 8. Manh mối (`C.clues`) — 8 cái

| Mã | en / vi | desc (EN) | descVi | where | Tìm ở |
|---|---|---|---|---|---|
| `tt_watch` | Mrs. Nam’s watch / đồng hồ của bà Năm | Mrs. Nam’s old watch. The glass has a crack. It stops at 9:40, the time of the fall. | Chiếc đồng hồ cũ của bà Năm. Mặt kính bị nứt. Kim dừng ở 9:40, đúng lúc bà ngã. | Behind the Stall | `tt_nam_talk` |
| `tt_rope` | the rope on the shelf / sợi dây trên kệ hàng | The rope for the boxes on the shelf. It is a new rope. The end is straight and clean: someone cuts it with scissors. | Sợi dây buộc thùng hàng trên kệ. Dây còn mới. Đầu dây thẳng và gọn: có người cắt nó bằng kéo. | Behind the Stall | `tt_shelf_look` |
| `tt_flour` | footprints in the rice flour / dấu chân trên bột gạo | There is rice flour on the floor between the shelf and the back door. There is only one line of footprints in it, from the shelf to the back door. They are big shoes with zigzag lines. There aren’t any footprints near the front. | Có bột gạo trên sàn, giữa kệ hàng và cửa sau. Trên đó chỉ có một hàng dấu chân, đi từ chân kệ ra cửa sau. Đó là giày to, đế có đường răng cưa. Phía trước không có dấu chân nào. | Behind the Stall | `tt_flour_look` |
| `tt_crane` | paper crane / con hạc giấy | A white paper crane on the roof of the banh chung stall. There is a word on it in blue: ON. | Một con hạc giấy trắng trên mái lán sạp bánh chưng. Trên đó có một chữ viết bằng mực xanh: ON. | Tet Market Lane | `tt_stall_look` |
| `tt_photo` | Thu Ha’s photo / bức ảnh của chị Thu Hà | Thu Ha’s photo, 9:40 a.m. Nobody is at the front of the banh chung stall. Mrs. Xuan is at her stall with a lot of customers. On the left, Khoa is sitting with Mr. Tho. There isn’t a paper crane on the roof. | Ảnh chị Thu Hà chụp lúc 9:40 sáng. Trước sạp bánh chưng không có ai. Bà Xuân đang ở sạp của mình với rất nhiều khách. Bên trái, anh Khoa đang ngồi với ông đồ Thọ. Trên mái lán chưa có con hạc giấy nào. | Flower Market | `tt_thuha_talk` |
| `tt_scissors` | the big scissors / cái kéo to | Mrs. Nam’s big scissors, with a green string. They are in the bucket under the tap in the back alley. There is some wet rice flour on them. | Cái kéo to của bà Năm, quai buộc sợi dây xanh lá. Nó nằm trong cái xô dưới vòi nước ở ngõ sau. Trên kéo còn dính bột gạo ướt. | Back Alley | `tt_tap_look` |
| `tt_shoes` | Luc’s trainers / đôi giày thể thao của anh Lực | Luc’s big white trainers have zigzag lines under them. They are wet on a sunny day. There is some white flour in the lines. | Đôi giày thể thao trắng to của anh Lực có đế răng cưa. Trời nắng mà giày ướt sũng. Trong các rãnh còn dính bột trắng. | Tet Market Lane | `tt_luc_shoes` |
| `tt_luc` | Luc’s words / lời khai của Lực | Khang pays me money. He says: make trouble for the shops that don’t want to go. | Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi. | Behind the Stall | cảnh cuối chương 2 (sau `tt_who`) |

`tt_luc` đúng chữ và đúng nghĩa như `00-chung.md` §4 (Vụ 8 dùng lại). Nó nằm trong `notYet` của spec nên không có trong bảng của bước kết luận.

---

## 9. Tài liệu (`C.docs`)

**`tt_tetlist`** — kind `notice`, title **GRANDMA HANH’S TET LIST** (dùng cho `tt_r_tet`)
- Before Tet: clean the house.
- Decorate the house with peach flowers.
- Buy ten banh chung from Mrs. Nam.
- Give lucky money to the children.
- Visit our relatives on the first day.
- Our first-footer this year: Mr. Tho!
- Don’t sweep the floor on the first day of Tet.
- Don’t break things at Tet.
vi: DANH SÁCH VIỆC TẾT CỦA BÀ HẠNH · Trước Tết: dọn dẹp nhà cửa. · Trang trí nhà bằng hoa đào. · Mua mười cái bánh chưng của bà Năm. · Lì xì cho các cháu. · Mùng Một đi thăm họ hàng. · Người xông đất năm nay: ông Thọ! · Ngày mùng Một không quét nhà. · Tết thì đừng làm vỡ đồ.

**`tt_notice`** — kind `notice`, title **OLD MARKET — NOTICE** (chỉ để xem, ở `tt_xuan_talk`)
- To all the stalls in this lane:
- Quach Phat Company wants to build a shopping centre here.
- All the stalls should move to the new market before March.
- Please talk to us.
- Quach Phat Company
vi: CHỢ CŨ — THÔNG BÁO · Gửi tất cả các sạp trong dãy hàng này: · Công ty Quách Phát muốn xây một trung tâm thương mại ở đây. · Tất cả các sạp nên dọn sang chợ mới trước tháng Ba. · Xin hãy nói chuyện với chúng tôi. · Công ty Quách Phát

**`tt_robot`** — kind `card`, title **ROBOT CLUB · 9:50 a.m.** (ảnh Nam gửi, ở `tt_stall_look`)
- Hi Lan! Here is our robot team.
- I’m at the robot club all morning.
- Our robot can dance!
- — Nam
vi: CÂU LẠC BỘ RÔ-BỐT · 9:50 sáng · Chào Lan! Đội rô-bốt của tớ đây. · Cả buổi sáng tớ ở câu lạc bộ rô-bốt. · Rô-bốt của bọn tớ biết nhảy đấy! · — Nam

---

## 10. Từ vựng chính (`C.vocab`) — 19 từ

| id | en | IPA | vi | ví dụ (EN — VI) | forms | dạy ở | dùng trong thử thách |
|---|---|---|---|---|---|---|---|
| `banh_chung` | banh chung | /ˌbɑːn ˈtʃʊŋ/ | bánh chưng | We eat banh chung at Tet. — Tết nhà mình ăn bánh chưng. | | intro | tt_q_crane, tt_r_tet |
| `wrist` | wrist | /rɪst/ | cổ tay | Mrs. Nam’s wrist hurts a little. — Cổ tay bà Năm hơi đau. | wrists | intro | tt_q_watch |
| `accident` | accident | /ˈæksɪdənt/ | tai nạn | Is it an accident? — Đó có phải là tai nạn không? | accidents | intro | tt_q_purpose, tt_w_accident |
| `on_purpose` | on purpose | /ɒn ˈpɜːpəs/ | cố ý, cố tình | Someone cuts the rope on purpose. — Có người cố ý cắt sợi dây. | | intro | tt_q_purpose |
| `helper` | helper | /ˈhelpə/ | người phụ việc, người phụ bán hàng | Luc is Mrs. Nam’s helper. — Lực là người phụ bán hàng của bà Năm. | helpers | intro | tt_q_cap |
| `lucky_money` | lucky money | /ˈlʌki ˌmʌni/ | tiền lì xì, tiền mừng tuổi | Children get lucky money at Tet. — Trẻ em được nhận tiền lì xì dịp Tết. | | tt_nam_talk | tt_f_some, tt_q_khoa, tt_f_should |
| `rope` | rope | /rəʊp/ | dây thừng | The rope holds the boxes on the shelf. — Sợi dây giữ các thùng hàng trên kệ. | ropes | tt_shelf_look | tt_q_rope, tt_w_cut |
| `scissors` | scissors | /ˈsɪzəz/ | cái kéo | The scissors are in the bucket. — Cái kéo ở trong xô. | | tt_shelf_look | tt_q_rope, tt_q_ribbon, tt_q_scissors |
| `rice_flour` | rice flour | /ˌraɪs ˈflaʊə/ | bột gạo | There is some rice flour on the floor. — Có ít bột gạo trên sàn. | | tt_flour_look | tt_q_prints, tt_q_tap, tt_q_shoes |
| `footprint` | footprint | /ˈfʊtprɪnt/ | dấu chân | There is only one line of footprints. — Chỉ có một hàng dấu chân. | footprints | tt_flour_look | tt_q_prints, tt_f_any, tt_q_purpose |
| `relative` | relative | /ˈrelətɪv/ | họ hàng, người thân | At Tet, we visit our relatives. — Tết, nhà mình đi thăm họ hàng. | relatives | tt_hanh_talk | tt_r_tet |
| `decorate` | decorate | /ˈdekəreɪt/ | trang trí | We decorate the house with peach flowers. — Nhà mình trang trí nhà bằng hoa đào. | decorates | tt_hanh_talk | tt_r_tet |
| `peach_flower` | peach flower | /ˈpiːtʃ ˌflaʊə/ | hoa đào | Peach flowers are pink. — Hoa đào màu hồng. | peach flowers | tt_hanh_talk | tt_r_tet, tt_q_vy, tt_q_tet |
| `apricot_flower` | apricot flower | /ˈeɪprɪkɒt ˌflaʊə/ | hoa mai | Apricot flowers are yellow. — Hoa mai màu vàng. | apricot flowers | tt_hanh_talk | tt_q_tet |
| `first_footer` | first-footer | /ˌfɜːst ˈfʊtə/ | người xông đất (xông nhà) | Mr. Tho is our first-footer this year. — Năm nay ông Thọ là người xông đất nhà mình. | first-footers | tt_hanh_talk | tt_r_tet |
| `wish` | wish | /wɪʃ/ | lời chúc | PHUC is a good wish for Tet. — PHÚC là một lời chúc tốt lành dịp Tết. | wishes | tt_tho_talk | tt_q_phuc |
| `tap` | tap | /tæp/ | vòi nước | There is a tap in the back alley. — Có một vòi nước ở ngõ sau. | taps | tt_tap_look | tt_q_tap |
| `wet` | wet | /wet/ | ướt | Luc’s shoes are wet. — Giày của Lực bị ướt. | | tt_tap_look | tt_q_tap, tt_q_vy, tt_q_shoes |
| `trouble` | trouble | /ˈtrʌbl/ | chuyện rắc rối (make trouble = gây chuyện) | You shouldn’t make trouble. — Cháu không nên gây chuyện. | | cuối chương 2 | tt_q_khang, tt_w_trouble |

## 11. Bài học (`C.lessons`) — 3 bài

### `should` — Should / shouldn’t: nên / không nên (hiện ở `tt_khoa_talk`)
- Dùng **should** để khuyên ai nên làm gì; **shouldn’t** (= should not) là không nên.
- Sau should / shouldn’t là động từ nguyên thể: **không thêm s, không có “to”**: She should wait. (không nói: She should waits / She should to wait.)
- Với mọi ngôi đều giống nhau: I / you / he / she / we / they should…
- Câu hỏi: Should I wait for Tet? — Yes, you should. / No, you shouldn’t.
- Dịp Tết hay nghe: You should visit your relatives. · You shouldn’t sweep the floor on the first day of Tet.
- Khác với must / mustn’t (Unit 5): must là bắt buộc phải làm, should chỉ là lời khuyên.
Ví dụ: You should visit your relatives at Tet. — Tết con nên đi thăm họ hàng. · You shouldn’t ask for lucky money. — Con không nên xin tiền lì xì. · Children should say kind words at Tet. — Trẻ em nên nói lời hay dịp Tết. · Should I wait for Tet? — Yes, you should. — Cháu có nên đợi đến Tết không? — Có, cháu nên đợi.
**quick `tt_q_should`** (words: lucky_money) — Khuyên anh Khoa đợi đến Tết. Chọn câu đúng.
- ✔ You should wait for Tet.
- ✘ You should to wait for Tet. — *Sau “should” là động từ nguyên thể, không có “to”: should wait.*
- ✘ You should waits for Tet. — *Sau “should” động từ không thêm s, với ngôi nào cũng vậy: should wait.*

### `someany` — Some / any (hiện ở `tt_nam_talk`)
- **some** = một vài, một ít. **any** = nào, chút nào (trong câu phủ định và câu hỏi).
- Câu khẳng định dùng some: There are some footprints. · There is some money in the bag.
- Câu phủ định dùng any: There aren’t any footprints near the front. · There isn’t any money in the bag now.
- Câu hỏi dùng any: Are there any footprints? · Is there any flour on his shoes?
- some / any đi với danh từ đếm được số nhiều (footprints, boxes) và danh từ không đếm được (money, flour, water).
- someone / somebody = ai đó · anybody = ai (câu phủ định, câu hỏi) · nobody = không ai: There isn’t anybody at the stall = Nobody is at the stall.
Ví dụ: There are some boxes on the shelf. — Có vài thùng hàng trên kệ. · There is some rice flour on the floor. — Có ít bột gạo trên sàn. · There aren’t any footprints near the front. — Phía trước không có dấu chân nào. · Is there any money in the bag? — Trong túi có tiền không?
**quick `tt_q_some`** (words: tap) — Trong cái xô dưới vòi nước có nước. Chọn câu đúng.
- ✔ There is some water in the bucket.
- ✘ There is any water in the bucket. — *Câu khẳng định dùng “some”. “any” chỉ dùng trong câu phủ định và câu hỏi.*
- ✘ There are some water in the bucket. — *“water” không đếm được nên dùng “There is”, không dùng “There are”.*

### `tet` — Phong tục Tết (hiện ở `tt_hanh_talk`)
- **Tet** là Tết Nguyên đán, ngày lễ lớn nhất trong năm của người Việt.
- **banh chung**: bánh chưng, gói bằng lá dong, nhân đậu xanh và thịt.
- **lucky money**: tiền lì xì, đựng trong phong bao đỏ (red envelopes); ông bà, bố mẹ mừng tuổi trẻ em.
- **peach flowers** (hoa đào, miền Bắc) · **apricot flowers** (hoa mai, miền Nam) · **kumquat tree** (cây quất).
- **visit relatives**: đi thăm họ hàng · **first-footer**: người xông đất, vị khách đầu tiên bước vào nhà ngày mùng Một.
- Nói về phong tục thì dùng hiện tại đơn: At Tet, people decorate their houses. · Children get lucky money.
Ví dụ: At Tet, people make banh chung. — Tết đến, người ta gói bánh chưng. · Children get lucky money in red envelopes. — Trẻ em được lì xì trong phong bao đỏ. · We visit our relatives on the first day. — Ngày mùng Một nhà mình đi thăm họ hàng. · A kind first-footer brings good luck. — Người xông đất hiền lành mang lại may mắn.
**quick `tt_q_tet`** (words: apricot_flower, peach_flower) — Hoa mai màu vàng, thường có ở miền Nam dịp Tết. Tiếng Anh gọi là gì?
- ✔ apricot flowers
- ✘ peach flowers — *Hoa đào (peach flowers) màu hồng, thường có ở miền Bắc. Hoa mai vàng là apricot flowers.*
- ✘ kumquat trees — *Cây quất (kumquat trees) có quả nhỏ màu cam, không phải hoa mai.*

---

## 12. Hai chương

### Chương 1 — Accident or On Purpose? / Tai nạn hay cố ý?
**recap:** Thứ Bảy, hai ngày trước Tết, ở chợ cũ cuối phố Bạch Đằng. Lúc 9 giờ 40, một thùng hàng trên kệ cao rơi trúng bà Năm bán bánh chưng: bà ngất một lúc, bong gân cổ tay, giờ đã ổn. Túi tiền lì xì bà để dành cho các cháu biến mất. Anh Lực, người phụ bán hàng, chạy đi kêu cứu và nói có một người đàn ông đội mũ đen chạy ra cửa sau. Tai nạn, hay có người cố ý?

**Mục tiêu (mỗi mục 2 gợi ý, gợi ý 2 chỉ đúng chỗ bấm):**
1. Nghe anh Lực kể, rồi vào phía sau sạp hỏi bà Năm — done `stmt:luc_chase`, `clue:tt_watch`
   - Anh Lực đứng ngay trước sạp bánh chưng. Phía sau sạp thì đi qua tấm rèm ở bên phải sạp.
   - Ở dãy hàng Tết, bấm vào anh Lực áo xanh lá, đứng trước sạp bánh chưng, phía bên trái. Rồi đi qua cửa “Behind the stall” ngay bên phải sạp, bấm vào bà Năm đang đứng cạnh ghế đẩu.
2. Xem kệ hàng và lớp bột gạo trên sàn — done `clue:tt_rope`, `clue:tt_flour`
   - Thùng hàng rơi từ chiếc kệ cao. Dưới chân kệ, sàn trắng xoá bột. Hãy hỏi bà Năm trước đã.
   - Phía sau sạp, bấm vào kệ hàng cao ở tường trên, bên phải. Rồi bấm vào lớp bột trắng trên sàn, giữa kệ hàng và cửa sau.
3. Hỏi anh Khoa và bà Xuân bán mứt — done `beat:tt_khoa_talk`, `beat:tt_xuan_talk`
   - Anh Khoa là cháu nội bà Năm, đang đứng cạnh bàn ông đồ. Bà Xuân bán mứt ở sạp bên phải. Nhớ xem sợi dây trên kệ hàng trước khi gặp bà Xuân.
   - Ở dãy hàng Tết, bấm vào anh Khoa áo khoác xanh dương, bên phải chiếc bàn trải giấy đỏ ở góc dưới bên trái. Rồi bấm vào bà Xuân trước sạp mứt ở góc trên bên phải.
4. Xem kỹ sạp bánh chưng, và ghé sạp bánh của bà Hạnh — done `clue:tt_crane`, `beat:tt_hanh_talk`
   - Nhìn kỹ sạp bánh chưng, cả trên mái lán. Bà Hạnh bán bánh ở sạp bên trái.
   - Ở dãy hàng Tết, bấm vào sạp bánh chưng ở giữa tường trên. Rồi bấm vào bà Hạnh trước sạp bánh HANH’S BAKERY ở góc trên bên trái.

**Cảnh cuối chương 1 (`end`):**
1. nar: Mọi người tụ lại phía sau sạp. Bà Năm vẫn đứng cạnh ghế đẩu, tay ôm cổ tay băng trắng. Phong đi đi lại lại, nhưng cẩn thận tránh xa lớp bột.
2. say banam: **Well, detective? Is it an accident?** / Thế nào, thám tử? Có phải tai nạn không?
3. **mcq `tt_q_purpose`** (words: accident, on_purpose, footprint)
   Q: Tai nạn hay cố ý? Chọn câu đúng với sổ tay của bạn.
   - ✔ On purpose. Someone cuts the rope, and someone is next to the shelf at 9:40.
   - ✘ An accident. The rope is old. — *Bà Năm nói dây còn mới, và đầu dây thẳng, gọn: có người cắt nó bằng kéo.*
   - ✘ An accident. Nobody is in the room. — *Trên lớp bột có một hàng dấu chân đi từ chân kệ ra cửa sau: lúc thùng hàng rơi, có người đứng ngay cạnh kệ mà không đỡ bà Năm.*
4. **write `tt_w_accident`** — Bạn trả lời bà Năm. Viết câu: “Đây không phải là tai nạn.” (words: accident)
   model: **It isn’t an accident.**
   accepted:
   - `{|No, }{|Mrs. Nam, }{It|This}{ is not| isn’t} an accident{|, Mrs. Nam}.` · `{|No, }{|Mrs. Nam, }It’s not an accident{|, Mrs. Nam}.`
5. say phong: **On purpose! Then who is it? Khoa wants money. Mrs. Xuan has scissors. Or the man in the black cap…** / Cố ý! Vậy là ai? Anh Khoa muốn có tiền. Bà Xuân có kéo. Hay là gã đội mũ đen…
6. say me: **The footprints go out of the back door. Let’s follow them!** / Dấu chân đi ra cửa sau. Mình đi theo chúng!
7. say phong: **Footprints in the rice flour… Let’s go, detective!** / Dấu chân trong bột… Đi thôi, thám tử!
8. chapter

### Chương 2 — Footprints in the Rice Flour / Dấu chân trong bột
**recap:** Dây buộc thùng hàng bị cắt bằng kéo, và lúc 9 giờ 40 có người đứng ngay cạnh kệ: không phải tai nạn. Trên lớp bột chỉ có một hàng dấu giày đế răng cưa, đi từ chân kệ ra cửa sau. Anh Lực nói anh đứng bán hàng trước sạp, rồi đuổi theo một người đội mũ đen. Anh Khoa muốn có tiền lì xì, bà Xuân thì cầm kéo. Con hạc thứ năm chữ ON nằm trên mái lán. Giờ thì đi theo dấu chân!

**Mục tiêu:**
1. Theo dấu chân ra ngõ sau, xem vòi nước — done `clue:tt_scissors`
   - Cửa sau ở tường bên phải, phía sau sạp bánh chưng. Dấu chân dẫn ra ngõ.
   - Phía sau sạp, đi qua cửa “Back alley” ở tường bên phải. Ở ngõ sau, bấm vào vòi nước ở tường trên, bên trái cái nồi luộc bánh to.
2. Ra chợ hoa: hỏi Vy và chị Thu Hà — done `beat:tt_vy_talk`, `flag:front_lie`
   - Dấu giày ướt đi về phía chợ hoa. Ở đó có Vy, và chị Thu Hà đang chụp ảnh.
   - Ở ngõ sau, đi qua cửa “Flower market” ở tường bên phải. Ở chợ hoa, bấm vào Vy đứng bên trái cây quất nhỏ ở bên phải, rồi bấm vào chị Thu Hà cầm máy ảnh ở bên trái, dưới hàng đào.
3. Hỏi ông đồ Thọ về anh Khoa — done `beat:tt_tho_talk`
   - Anh Khoa nói lúc ấy anh ngồi ở bàn ông đồ. Hỏi ông đồ xem có đúng không.
   - Ở dãy hàng Tết, bấm vào ông đồ râu tóc bạc ở góc dưới bên trái, bên trái chiếc bàn trải giấy đỏ.
4. Nói chuyện lại với anh Lực — done `clue:tt_shoes`, `flag:luc_lie`
   - Anh Lực đang đứng nghỉ ở cuối dãy hàng. Hãy tìm cái kéo, hỏi Vy và xem ảnh của chị Thu Hà trước đã.
   - Ở dãy hàng Tết, bấm vào anh Lực ở bên trái chiếc ghế dài, góc dưới bên phải.
5. Cùng Phong xếp lại buổi sáng — done `flag:timeline`
   - Phong muốn cùng bạn xếp các việc theo giờ. Sổ tay đã có đủ giờ giấc.
   - Ở dãy hàng Tết, bấm vào Phong đứng giữa dãy hàng, phía trên bên trái chiếc ghế dài.

**Cảnh cuối chương 2 (`end`):**
1. nar: Bạn và Phong gọi mọi người ra phía sau sạp bánh chưng: bà Năm, anh Khoa, bà Xuân, ông đồ Thọ, bà Hạnh, Lan và chị Thu Hà. Anh Lực đứng nép ở góc, mắt nhìn đôi giày ướt. Đúng lúc ấy, bác Long, bác bảo vệ trường, cũng vừa đi chợ Tết tới nơi.
2. say long: **I hear there’s some trouble here. Go on, detective.** / Bác nghe nói ở đây có chuyện. Cháu cứ nói tiếp đi, thám tử.
3. say banam: **Detective, who cuts my rope and takes my money?** / Thám tử, ai cắt dây và lấy tiền của bà?
4. nar: Trước khi trả lời, hãy mở **sổ tay** vụ án và xem lại các manh mối: chiếc đồng hồ dừng ở 9:40, sợi dây bị cắt, hàng dấu chân trên bột, con hạc giấy, ảnh của chị Thu Hà, cái kéo trong xô, đôi giày của anh Lực. Rồi chọn người đã làm và manh mối chứng minh điều đó.
5. **accuse `tt_who`**
   - q: Ai đã cắt dây làm thùng hàng rơi trúng bà Năm và lấy túi tiền lì xì? Manh mối nào chứng minh?
   - whoQ: 1. Ai đã làm?
   - who: `luc`, `baxuan`, `khoa` · culprit: `luc`
   - evid: `tt_watch`, `tt_rope`, `tt_flour`, `tt_crane`, `tt_photo`, `tt_scissors`, `tt_shoes` (cả 7 manh mối đã có, theo thứ tự tìm thấy; `tt_luc` chưa có)
   - ev: `tt_shoes`, `tt_flour`
   - whyWho:
     - `baxuan`: Ảnh chị Thu Hà chụp lúc 9 giờ 40 cho thấy bà Xuân đang bán hàng cho rất đông khách ở sạp mứt. Bà đi guốc gỗ đế nhỏ, phẳng, còn dấu chân trên bột là giày thể thao to đế răng cưa. Kéo của bà nhỏ, buộc ruy băng đỏ; cái kéo trong xô là kéo to của sạp bà Năm.
     - `khoa`: Anh Khoa muốn có tiền thật, nhưng lúc 9 giờ 40 anh ngồi ở bàn ông đồ Thọ: ông đồ kể, và ảnh của chị Thu Hà cũng có anh. Giày anh đế vòng tròn, không phải răng cưa. Anh đang xin chữ PHÚC để tặng bà.
   - whyEv: Manh mối này chưa nối chuyện ở kệ hàng với một người cụ thể. Hãy tìm manh mối cho thấy hàng dấu chân trên bột là của ai.
   - whyE:
     - `tt_watch`: Đồng hồ chỉ cho biết thùng hàng rơi lúc 9 giờ 40, chưa cho biết ai làm.
     - `tt_rope`: Sợi dây bị cắt cho biết có người cố ý, nhưng chưa cho biết người đó là ai.
     - `tt_crane`: Con hạc giấy là một bí ẩn khác. Nó được đặt lên mái sau 9 giờ 40 và không cho biết ai cắt dây.
     - `tt_photo`: Ảnh cho thấy anh Lực nói dối là đứng bán hàng trước sạp. Nói dối thì đáng ngờ, nhưng chưa chứng minh anh ấy cắt dây. Hãy tìm manh mối nối anh Lực với hàng dấu chân.
     - `tt_scissors`: Cái kéo là của sạp bà Năm, ai đi qua sạp cũng có thể lấy. Nó cho biết kẻ gian ra vòi nước, nhưng chưa chỉ ra là ai.
   - why: Đúng rồi! Trên lớp bột chỉ có MỘT hàng dấu chân, đế răng cưa, đi từ chân kệ ra cửa sau: chẳng có “người đàn ông đội mũ đen” nào, cũng chẳng có ai đuổi theo cả. Đôi giày của anh Lực đế răng cưa, ướt sũng giữa trời nắng, trong rãnh còn dính bột gạo. Người đứng cạnh kệ lúc 9 giờ 40 rồi đi ra cửa sau chính là anh Lực!
6. say luc: **Yes… it’s me. I’m so sorry, Mrs. Nam.** / Vâng… là cháu. Cháu xin lỗi bà Năm nhiều lắm.
7. nar: Lực kể hết. Nhà Lực nghèo, Tết này chẳng có tiền. Một tuần trước Tết, có người trả tiền cho Lực đến xin làm phụ bán hàng ở sạp bà Năm. Sáng nay, lúc bà Năm đứng bán trước sạp, Lực lấy cái kéo to, lẻn ra phía sau, định cắt dây cho mấy thùng bánh rơi xuống hỏng hết. Đúng lúc ấy bà Năm vén rèm đi vào. Lực nấp sau kệ, tay run quá, nhát kéo cắt đứt hẳn sợi dây. Thùng hàng rơi trúng vai bà. Lực hoảng hốt, chộp lấy túi tiền cho giống một vụ trộm, rồi chạy qua lớp bột ra cửa sau.
8. nar: Ra đến ngõ, Lực rửa giày ở vòi nước, ném cái kéo vào xô, giấu túi tiền trong cái nồi luộc bánh to. Rồi Lực chạy vòng qua chợ hoa, vào dãy hàng, hét lên “Cứu với!”, và bịa ra một người đàn ông đội mũ đen.
9. say luc: **There isn’t a thief in a black cap. But I know a man in a black cap: Khang.** / Chẳng có kẻ trộm đội mũ đen nào cả. Nhưng cháu có biết một người đội mũ đen: anh Khang.
10. say luc: **Khang pays me money. He says: make trouble for the shops that don’t want to go.** / Anh Khang trả tiền cho cháu. Anh ấy bảo: gây chuyện ở các sạp không chịu dọn đi.
11. clue `tt_luc`
12. vocab `trouble`
13. say luc: **He says: tell people the cakes at Hanh’s stall are bad. I’m sorry, Grandma Hanh.** / Anh ấy còn bảo: đi nói với mọi người là bánh ở sạp bà Hạnh bị hỏng. Cháu xin lỗi bà Hạnh.
14. **mcq `tt_q_khang`** (words: trouble)
    Q: Khang trả tiền để Lực gây chuyện. Khang muốn gì?
    - ✔ He wants the old stalls in this market to go.
    - ✘ He wants some banh chung for Tet. — *Khang đâu cần bánh chưng. Hắn trả tiền để Lực gây chuyện (make trouble) ở các sạp không chịu dọn đi.*
    - ✘ He wants Luc to help Mrs. Nam. — *Ngược lại! Khang muốn Lực gây chuyện (make trouble) cho bà Năm, để bà sợ mà dọn sạp đi.*
15. nar: Lực dẫn mọi người ra ngõ sau, mở nắp cái nồi luộc bánh to, lấy ra túi tiền màu đỏ, hai tay trả lại bà Năm. Bên trong, những phong bao lì xì vẫn còn nguyên.
16. say banam: **Luc, you can’t take people’s things. And you shouldn’t make trouble at the market. But at Tet, everybody should have a new start.** / Lực, cháu không được lấy đồ của người khác. Và cháu không nên gây chuyện ở chợ. Nhưng Tết đến, ai cũng nên được bắt đầu lại.
17. **write `tt_w_trouble`** — Bà Năm dặn Lực. Viết câu: “Cháu không nên gây chuyện ở chợ.” (words: trouble)
    model: **You shouldn’t make trouble at the market.**
    accepted:
    - `{|Luc, }you{ should not| shouldn’t} make{| any} trouble{| at the market| in the market| at the Tet market| here}.`
    - `you{ should not| shouldn’t} make{| any} trouble{| at the market| in the market| at the Tet market| here}, Luc.`
18. say long: **Luc, come with me. Tell the police about this Khang. It’s the right thing.** / Lực, đi với bác. Kể với công an về cái anh Khang này. Đó là việc nên làm.
19. say luc: **Yes, Mr. Long. I can tell them everything.** / Vâng ạ, bác Long. Cháu sẽ kể hết.
20. say long: **Khang again… The card in the back lane, and now this. Be careful, detective.** / Lại là Khang… Tấm danh thiếp ở hẻm sau, giờ lại chuyện này. Cẩn thận đấy, thám tử.
21. nar: Bà Năm chọn một cái bánh chưng to nhất, dúi vào tay Lực: “Mang về cho mẹ cháu ăn Tết.” Lực cúi đầu thật thấp, mắt đỏ hoe.
22. say khoa: **Grandma, this is for you. PHUC: happiness.** / Bà ơi, cái này cháu tặng bà. Chữ PHÚC: hạnh phúc.
23. say banam: **Oh, Khoa! Thank you. Your lucky money is in my bag… but you should wait for Tet!** / Ôi, Khoa! Cảm ơn cháu. Tiền lì xì của cháu ở trong túi bà… nhưng cháu nên đợi đến Tết nhé!
24. say baxuan: **Nam, you’re lucky. And I’m happy. Now we can argue every day again!** / Bà Năm, bà may mắn đấy. Tôi mừng lắm. Giờ thì ngày nào mình lại cãi nhau được rồi!
25. say lan: **Luc tells people our cakes are bad… and now the story is everywhere. Dad still wants to sell the shop.** / Anh Lực đi nói bánh nhà tớ hỏng… giờ thì tin đồn lan khắp nơi rồi. Bố tớ vẫn muốn bán tiệm.
26. say thuha: **Then let’s write the true story! People should know the truth about Hanh’s cakes.** / Vậy thì mình viết sự thật đi! Mọi người nên biết sự thật về bánh của bà Hạnh.
27. say phong: **Two detectives, one reporter… We need a team name, detective!** / Hai thám tử, một phóng viên… Mình cần một cái tên cho đội đấy, thám tử!
28. nar: Bạn mỉm cười, tay mân mê con hạc giấy chữ ON. SAVE… THE… OLD… SHOPS… ON… Câu ấy vẫn chưa xong. Và Khang vẫn đang ở đâu đó. Hãy xem Bảng điều tra ở nhà bạn.
29. finish

---

## 13. Đếm thử thách: 32 (trong khoảng 24–34)

tt_luc_talk 2 (`tt_o_look`, `tt_q_cap`) · tt_nam_talk 2 (`tt_q_watch`, `tt_f_some`) · tt_shelf_look 2 (`tt_q_rope`, `tt_w_cut`) · tt_flour_look 2 (`tt_q_prints`, `tt_f_any`) ·
tt_khoa_talk 2 (`tt_q_khoa`, `tt_f_should`) · tt_xuan_talk 2 (`tt_q_ribbon`, `tt_o_sweep`) · tt_hanh_talk 1 (`tt_r_tet`, 3 câu) · tt_stall_look 1 (`tt_q_crane`) ·
cuối chương 1: 2 (`tt_q_purpose`, `tt_w_accident`) · tt_tap_look 2 (`tt_q_tap`, `tt_q_scissors`) · tt_vy_talk 1 (`tt_q_vy`) · tt_thuha_talk 2 (`tt_q_photo`, `tt_contra_front`) ·
tt_tho_talk 2 (`tt_q_phuc`, `tt_w_khoa`) · tt_luc_shoes 2 (`tt_q_shoes`, `tt_contra_chase`) · tt_phong_time 1 (`tt_time`) · cuối chương 2: 3 (`tt_who`, `tt_q_khang`, `tt_w_trouble`) ·
câu hỏi nhanh của bài học 3 (`tt_q_should`, `tt_q_some`, `tt_q_tet`).

Các loại: mcq 18 (nghe: `tt_q_cap`, `tt_q_khoa`, `tt_q_vy`; nhìn ảnh: `tt_q_watch`, `tt_q_prints`, `tt_q_photo`, `tt_q_shoes`) · order 2 · fill 3 · read 1 · write 4 · contra 2 · timeline 1 · accuse 1.
Không có câu mcq nào bắt đầu bằng “Ai đã / Ai đang”; chỉ ra thủ phạm chỉ nằm ở `tt_who`.

---

## 14. Phần của vụ trong câu chuyện lớn (`cases/mua-1.js`)

**Con hạc:** `C.crane = { n: 5, word: 'ON' }` — trên mái lán sạp bánh chưng của bà Năm. Giấy trắng, chữ in hoa mực xanh.

**Ghi chú trên Bảng điều tra (`C.notes`):**
- `tt_crane5` · `cranes` · Con hạc giấy thứ năm: chữ ON, nằm trên mái lán sạp bánh chưng của bà Năm ở chợ Tết. Giấy trắng, chữ in hoa mực xanh, như những con trước. Trong ảnh chị Thu Hà chụp lúc 9:40, trên mái chưa có hạc: con hạc được đặt lên sau đó, lúc mọi người chạy vào đỡ bà Năm. Lúc ấy ở chợ có Vy (đi chợ hoa cùng bố mẹ), chị Thu Hà, Phong. SAVE · THE · OLD · SHOPS · ON…
- `tt_nam` · `cranes` · Sáng hôm ấy Nam không đi chợ Tết: Nam ở câu lạc bộ rô-bốt cả buổi sáng. Nam gửi cho Lan ảnh cả đội rô-bốt, góc ảnh ghi 9:50, mà câu lạc bộ cách chợ cả cây số. Vậy Nam không thể đặt con hạc ON.
- `tt_vy` · `cranes` · Vy (6B) ở chợ hoa cùng bố mẹ, ngay cạnh ngõ sau và dãy hàng. Bố Vy mặc vest xám, nghe điện thoại suốt. Vy kể có một anh cao, giày ướt, chạy qua hàng đào khoảng 9:45. Vy rất ít nói, nhưng để ý mọi thứ.
- `tt_thuha` · `thuha` · Lúc 9:40 chị Thu Hà đứng ngay trước sạp bánh chưng, chụp ảnh rồi sang chợ hoa. Bức ảnh của chị giúp bắt được lời nói dối của Lực. Chị ngắm con hạc ON rất lâu và chụp lại nó.
- `tt_quach` · `quach` · Lời khai của Lực: “Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi.” Thông báo của Công ty Quách Phát ở chợ cũ: các sạp “nên” dọn sang chợ mới trước tháng Ba để xây trung tâm thương mại. Lại là Khang (mũ đen, áo khoác tối) đứng sau.
- `tt_bakery` · `bakery` · Tết mà sạp bánh của bà Hạnh vắng khách: có tin đồn bánh nhà Lan bị hỏng. Lực thú nhận chính Khang bảo Lực đi nói bánh hỏng. Nhưng tin đồn đã lan khắp nơi, bố Lan tính chuyện bán tiệm. Chị Thu Hà hứa viết bài nói sự thật.
- `tt_phong` · `phong` · Vụ chợ Tết: Phong lại đoán vội (anh Khoa, bà Xuân, rồi “gã đội mũ đen”), nhưng chính Phong tìm ra cái kéo trong xô nước và cùng bạn xếp lại buổi sáng. Phong nói: “Mình cần một cái tên cho đội!”
- `tt_long` · `long` · Bác Long tình cờ đi chợ Tết, nghe chuyện liền dẫn Lực đi kể với công an về Khang. Bác nhắc: “Lại là Khang… Cẩn thận đấy.”

**Sợi chỉ đỏ (`C.links`):** `[['quach', 'bakery'], ['quach', 'long']]`

**Bài báo (`C.news`)** — no 5 · by Thu Ha · picture `tt_flour`
- headline: **Footprints in the Rice Flour** / Dấu chân trong bột gạo
- It is two days before Tet, and the old market is very busy. / Hai ngày trước Tết, chợ cũ đông vui tấp nập.
- A box falls on Mrs. Nam, the banh chung seller. Her wrist hurts, but she is OK now. / Một thùng hàng rơi trúng bà Năm, người bán bánh chưng. Cổ tay bà bị đau, nhưng giờ bà đã ổn.
- Her lucky money for her grandchildren is not on its nail! / Túi tiền lì xì bà để dành cho các cháu không còn trên cái đinh!
- A young detective finds only one line of footprints in the rice flour, and a pair of wet shoes. / Một thám tử nhí chỉ tìm thấy một hàng dấu chân trên bột gạo, và một đôi giày ướt.
- The money is back with Mrs. Nam. And Hanh’s cakes are good, not bad. Please buy them! / Tiền đã về với bà Năm. Còn bánh của bà Hạnh thì ngon chứ không hỏng. Mọi người hãy mua nhé!
- next: Số sau: Rạp chiếu phim sắp chiếu bộ phim về phố cổ Hải Dương. Và một câu hỏi lớn: ai trả tiền cho Khang?

---

## 15. Từ cho `C.dict` (dự kiến; chạy bài kiểm tra để bổ sung từ còn thiếu)

market=chợ · old=cũ · lane=dãy hàng, ngõ · stall / stalls=sạp hàng · busy=đông, bận · seller=người bán · box / boxes=thùng, hộp · falls / fall=rơi, ngã; cú ngã (the time of the fall = lúc ngã) · down=xuống · floor=sàn nhà · roof=mái · shelf=cái kệ · string / strings=sợi dây, lạt buộc · nail=cái đinh · cut / cuts=cắt · straight=thẳng · end=đầu, cuối · new=mới · bites=cắn · line / lines=hàng, đường kẻ · zigzag=ngoằn ngoèo, răng cưa · shoes=giày · trainers=giày thể thao · front=phía trước · back=phía sau · curtain=tấm rèm · walks=đi bộ · over=qua, trên · noise=tiếng động · boom=ầm · catch=bắt kịp · fast=nhanh · cap=mũ lưỡi trai · black=đen · dark=tối màu · jacket=áo khoác · glass=mặt kính · crack=vết nứt · watch=đồng hồ đeo tay · stops=dừng · hurts=đau · little=một chút (a little = hơi) · strong=khoẻ · woman=người phụ nữ · envelopes=phong bao · red=đỏ · bag=túi · grandchildren=các cháu · grandparents=ông bà · guitar=đàn ghi-ta · ask / asks=hỏi, xin · calligraphy=thư pháp (calligraphy stall = chỗ ông đồ viết chữ) · word=chữ · happiness=hạnh phúc · means=có nghĩa là · sit / sits=ngồi · writing / write=viết · young=trẻ, nhỏ · sweep=quét · dust=bụi · luck=may mắn · ginger=gừng · coconut=dừa · sweets=kẹo, mứt · ribbons=ruy băng · argue=cãi nhau · bigger=to hơn · notice=thông báo · company=công ty · build=xây · shopping=mua sắm (shopping centre = trung tâm thương mại) · centre=trung tâm · move=dọn đi · march=tháng Ba · breaks=vỡ, gãy · missing=bị mất, không thấy · mud=bùn · wash / washes=rửa · off=khỏi, ra khỏi · bucket=cái xô · water=nước · alley=ngõ · raining=đang mưa · kumquat=cây quất · tree / trees=cây · branch=cành · pink=hồng · yellow=vàng · north=miền Bắc · south=miền Nam · love=thích, yêu · family=gia đình · photo / photos=ảnh · story=bài báo, câu chuyện · crane=con hạc · paper=giấy · blue=xanh dương; mực xanh · thief=kẻ trộm · police=công an · truth=sự thật · true=thật · everybody=mọi người · everywhere=khắp nơi · team=đội · name=tên · start=sự bắt đầu (a new start = bắt đầu lại) · promise=hứa · cakes=bánh ngọt · customer / customers=khách hàng · gift=quà · brings=mang lại · pole=cây sào · lanterns=đèn lồng · robot=rô-bốt · club=câu lạc bộ · dance=nhảy · sending=đang gửi · sentence=câu · witness=nhân chứng · right=đúng · careful=cẩn thận · poor=tội nghiệp; nghèo · problem=vấn đề (no problem = không sao) · worry=lo · sunny=nắng · dry=khô · pair=đôi (a pair of scissors = cái kéo) · person=người · beautiful=đẹp · sorry=xin lỗi · hope=mong · happy=vui · lucky=may mắn (dùng một mình: you’re lucky) · twenty=hai mươi · ten=mười · forty=bốn mươi · er=ờ.

---

## 16. Vì sao vụ này công bằng (để người duyệt kiểm tra)

| Câu hỏi | Trả lời bằng manh mối trong sổ tay |
|---|---|
| Tai nạn hay cố ý? | `tt_rope`: dây mới, đầu dây thẳng và gọn → bị kéo cắt. `tt_flour`: một hàng dấu chân đi **từ chân kệ** ra cửa sau, và bột chỉ đổ ra **sau** khi thùng rơi → lúc 9:40 có người đứng ngay cạnh kệ mà không đỡ bà Năm → cố ý. |
| Có “người đàn ông đội mũ đen” không? | `luc_chase` nói có hai người chạy ra cửa sau (hắn và Lực đuổi theo). `tt_flour` chỉ có **một** hàng dấu chân → không có ai thứ hai (contra `tt_contra_chase`). |
| Lực có đứng bán trước sạp lúc 9:40? | `tt_photo` chụp đúng 9:40, ngay trước tiếng ầm (`thuha_boom`): trước sạp không có ai (contra `tt_contra_front`). |
| Ai đi ra cửa sau? | Dấu giày to đế răng cưa (`tt_flour`) → ra vòi nước rửa giày, bỏ kéo vào xô (`tt_scissors`) → dấu giày ướt qua chợ hoa (`vy_wet`: anh cao, giày ướt, 9:45) → vào dãy hàng lúc 9:45 (`xuan_luc`). `tt_shoes`: giày Lực đế răng cưa, ướt giữa trời nắng, còn bột trong rãnh. |
| Bà Xuân? | Có động cơ (muốn chỗ của bà Năm, cãi nhau hằng ngày) và có kéo: mồi nhử trung thực. Bị loại vì `tt_photo` (đang bán cho đông khách lúc 9:40), guốc gỗ đế nhỏ phẳng (nhìn ở `tt_xuan_talk`) khác dấu giày to răng cưa, và kéo của bà nhỏ, buộc ruy băng đỏ (`tt_q_ribbon`, `tt_q_scissors`). |
| Anh Khoa? | Có động cơ (muốn tiền lì xì sớm) và cao, đi giày to: mồi nhử trung thực. Bị loại vì `tt_photo` (đang ngồi với ông đồ lúc 9:40), `tho_khoa` (ông đồ: 9:30–10:00), và đế giày vòng tròn (nhìn ở `tt_khoa_talk`). |
| Chi tiết “sáng giá” cho trẻ tinh ý | Cái kéo của sạp mất từ đầu, và Lực vội đổ cho “gã mũ đen”; Lực là người “tìm thấy” bà Năm lại chạy vào **từ phía chợ hoa**; bà Hạnh nghe kể kẻ tung tin đồn bánh hỏng là “một cậu cao, áo xanh lá”. Trẻ đếm hàng dấu chân ngay ở chương 1 có thể nghi Lực sớm: phần thưởng cho trẻ chú ý, không phá chuyện. |

Con hạc giấy, Vy, Nam, chị Thu Hà: hạt giống cho Vụ 8, không dính tới việc ai cắt dây; lời giải thích khi chọn sai đã nói rõ điều đó.
Không ai chết, không máu, không dao súng (chỉ có cái kéo cắt lạt). Bà Năm ngất một lúc, bong gân cổ tay, đã tỉnh và ổn ngay trong phim lẫn trong truyện.

## 17. Ghi chú cho người dựng (`data.js`, `story.js`, `art.js`)

- **Phim mở đầu không được có chữ “lucky”** (chứa chuỗi “luc” = tên thủ phạm viết thường). Câu tiếng Việt “lúc” có dấu thì không sao.
- `tt_flour` có `when: ['flag:intro']` để phim mở đầu bắt đầu với sàn sạch; trong phim, bột là vật `flour` (prop `tet_flour`, `hidden: true`) hiện ra sau khi thùng hàng rơi. Không có bước “người ngã” trong phim: câu chữ *Mrs. Nam falls down* kể thay.
- `tt_luc1` (chương 1, trước sạp) và `tt_luc2` (chương 2, cạnh ghế dài) là cùng một người `luc`; tương tự `tt_phong1` / `tt_phong2`. Ở `tt_tap_look` Phong nói dù hình của Phong đứng ở dãy hàng (như vụ gấu bông).
- `tt_tho` chỉ có một thing; idle dùng chung cho cả hai chương, nhịp `tt_tho_talk` mở ở chương 2.
- Bà Xuân nói một câu trong `tt_stall_look` (khều con hạc) dù đứng ở sạp bên cạnh: lời trong cảnh, không cần đứng sát.
- `fill tt_f_should`: `answer: ['shouldn’t', "shouldn't", 'should not']`, `opts: ['shouldn’t', 'should', 'aren’t']` (đáp án đầu tiên phải nằm trong `opts`).
- `order tt_o_sweep`: `also: ['At Tet, you shouldn’t sweep the floor.']` (đúng các chữ của đáp án).
- Bác Long chỉ có trong `C.people` (không phải thing) vì chỉ nói ở cảnh cuối; tương tự không cần thing cho Nam, Khang.
- Mã người mới: `baxuan`, `khoa`, `ongtho` (khai hình trong `data.js` bằng `TT.cast.looks.<mã> = TT.cast.looks.<mã> || {…}`).
- Dòng spec: thêm `notYet: ['tt_luc']` vào dòng `tet` của `ALL` trong `tests/content.test.js` (manh mối lời khai chỉ có sau bước kết luận, như `trophy`).
- Không cần sửa engine.
