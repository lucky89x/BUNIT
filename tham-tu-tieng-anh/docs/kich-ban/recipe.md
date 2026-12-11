# Vụ 4 — The Dark Stairs / Cầu thang tối trong kho (`recipe`)

Kịch bản đầy đủ để dựng `cases/recipe/data.js`, `story.js`, `art.js`. Mọi sự thật chung theo `docs/kich-ban/00-chung.md`.
Câu tiếng Anh chỉ dùng ngữ pháp tới **Unit 4**: hiện tại đơn, trạng từ tần suất, there is/are, giới từ, ’s, hiện tại tiếp diễn,
tả người, địa điểm trong phố, chỉ đường, so sánh hơn, `can / can’t`, câu mệnh lệnh, `let’s`.
**Không có thì quá khứ** (không was/were/did/-ed quá khứ), **không must/should** (Unit 5–6), **không so sánh nhất** (best, fastest…).
Chuyện đã xảy ra kể bằng lời dẫn tiếng Việt hoặc bằng hiện tại đơn (“I go down… the rug moves… boom!”).

---

## 1. Thẻ vụ án

| Khoá | Giá trị |
|---|---|
| id | `recipe` |
| title / titleVi | `The Dark Stairs` / `Cầu thang tối trong kho` |
| grade, unit, order, size | 6, **4**, **4**, `short` |
| place | `restaurant` |
| after | `['teddy']` |
| minutes | 30 |
| cover | `rc_bulb` (cầu thang tối, bóng đèn lỏng) |
| start | `{ room: 'rc_dining', x: 10, y: 6.6 }` |
| culprit | `khang` |
| focus | `Địa điểm trong phố · chỉ đường: go along, turn left/right, on your left/right, opposite, between, next to · so sánh hơn: quieter, bigger, older, more crowded than` |
| blurb | `Trưa thứ Bảy ở nhà hàng Bếp nhà Tư. Bác đầu bếp ngã ở cầu thang kho tối om, cuốn sổ công thức gia truyền biến mất. Tai nạn, hay có người cố ý?` |
| ranks | 0 `Thám tử tập sự` · 170 `Thám tử nhí` · 240 `Thám tử tài ba` · 290 `Thám tử lừng danh` (31 thử thách trong truyện + 3 câu hỏi nhanh của bài học = 34 → tối đa 340) |
| names (tên riêng, không cần nghĩa) | `Tu, Hanh, Bao, Oanh, Khang, Ba, Lien, Son, Vy, Lan, Phong, Long, Quach, Phat, Bach, Dang, Nguyen, Du, Tran, Hung, Dao, Mr, Mrs, OLD, SAVE, THE` |

Tên nhà hàng: **Tu’s Kitchen** (Bếp nhà Tư), một nhà hàng **60 năm tuổi** ở góc phố Bạch Đằng và phố Trần Hưng Đạo, đi bộ từ tiệm bánh nhà Lan một lát là tới (không sát cạnh tiệm bánh: dãy nhà cũ của phố Bạch Đằng là nhà thám tử, tiệm bánh bà Hạnh, hiệu sách nhỏ của ông Thanh, quán trà cô Kim; xem bản đồ `rc_map`). Món nổi tiếng: **bún cá** (tiếng Anh gọi chung là *noodle soup*).

Spec trong `tests/content.test.js` giữ nguyên: `recipe: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34] }`.
Vụ này có: 4 phòng · 2 chương · 3 nghi phạm · **8 manh mối** · **20 từ** · **3 bài học** · **31 thử thách** (+ 3 câu hỏi nhanh trong bài học = 34).

---

## 2. Nhân vật

| Mã | Tên (`name`) | `role` | Nghi phạm | `about` | Hình |
|---|---|---|---|---|---|
| `tu` | Mr. Tu | Bác đầu bếp, chủ nhà hàng Bếp nhà Tư | | Vui tính, hay đùa. Ngã ở cầu thang kho, gãy chân, đã được bác sĩ bó bột, không sao. Cuốn sổ công thức của bà bác biến mất. | `LOOK.tu` |
| `lan` | Lan | Lớp 6A, bạn cùng lớp | | Thứ Bảy nào cũng mang bánh mì tới nhà hàng của bác Tư. Dạo này tiệm bánh nhà Lan vắng khách. | `LOOK.lan` |
| `phong` | Phong | Lớp 6B, “thám tử” hàng xóm | | Đoán nhanh, chạy nhanh. Từ vụ trước, cậu ấy coi bạn là đồng đội… nhưng vẫn muốn thắng. | `LOOK.phong` |
| `long` | Mr. Long | Bác bảo vệ trường | | Hay ăn trưa sớm ở đây cho yên tĩnh. Rất tinh mắt. | `LOOK.long` |
| `bao` | Bao | Anh phục vụ bàn, 19 tuổi | **có** | Vụng về nhưng thật thà. Giữ chiếc chìa khoá thứ hai của nhà kho. Mơ làm đầu bếp. | mới: `TT.cast.looks.bao` |
| `oanh` | Mrs. Oanh | Chủ quán bún đối diện | **có** | Rất muốn biết bí quyết món bún cá của bác Tư. Cả buổi ngồi ở quầy, ghi chép vào một cuốn sổ nhỏ màu xanh lá. | mới: `TT.cast.looks.oanh` |
| `khang` | Khang | Người giao rau, lần đầu tới nhà hàng | **có** (thủ phạm) | Mũ lưỡi trai đen, áo khoác tối màu. Nói là mình giao rau cho nhà hàng. | `LOOK.khang` |
| `vy` | Vy | Lớp 6B, bạn cùng lớp của Phong | | Ít nói, rất thích gấp giấy. Đang ăn trưa với bố ở bàn cạnh cửa sổ. | `LOOK.vy` |
| `greysuit` | Man in a grey suit | Đang ăn trưa với Vy | | Một người đàn ông mặc vest xám, nói điện thoại rất khẽ. | `LOOK.quach` (cùng hình với ông Quách, để Vụ 8 nhận ra; **không bao giờ nói tên**) |

Hình tạm mới (trong `data.js`, dạng `TT.cast.looks.x = TT.cast.looks.x || {…}`):
- `bao`: `{ sex: 'm', skin: '#e9bb8f', hair: '#1b1512', style: 'short', shirt: '#f7f7f2', pants: '#1e2128', apron: '#2b2f38' }` (áo trắng, tạp dề đen của người phục vụ; trẻ, không `adult`, có thể `tall: true`).
- `oanh`: `{ sex: 'f', skin: '#efc49a', hair: '#2a1d18', style: 'bun', shirt: '#9b3b4a', pants: '#3b3340', adult: true, apron: '#f3d7a8' }`.

`greysuit` không nói câu nào (chỉ có `idle` là lời dẫn). Không ai gọi ông là “Mr. …”. Vy gọi “my dad”.

Tính cách:
- **Bác Tư**: lạc quan, đùa suốt (“Chân bác bó bột, chứ miệng bác có bó bột đâu!”), thương nhà hàng như con.
- **Phong**: đồng đội nhanh nhảu. Đoán vội hai lần (anh Bảo, rồi cô Oanh), đọc bản đồ rẽ nhầm. Nhưng khi kẻ áo khoác tối bỏ chạy, Phong lao theo và **nhặt được tấm danh thiếp**: lần này cậu ấy có công thật.
- **Lan**: ấm áp, lo cho tiệm bánh nhà mình, thuộc đường trong phố, nghĩ ra lối tắt qua hẻm sau.
- **Bác Long**: điềm tĩnh, ít lời, nhìn là thấy. Nhắc tới “việc cũ” rồi lảng đi (“chuyện dài lắm”).
- **Anh Bảo**: lóng ngóng, sợ bị nghi, thật lòng muốn học nghề bác Tư.
- **Cô Oanh**: kiêu, hay so bì, hơi tò mò quá mức, nhưng không gian dối; cuối vụ được bác Tư mời sang nấu cùng.
- **Khang**: thân thiện giả tạo, đổ khéo nghi ngờ sang anh Bảo, nói dối về ngày giao rau.

---

## 3. Bốn phòng

Phòng 20 × 9 ô, tường bao quanh; sàn đi được từ (1,1) tới (18,7). Mỗi phòng có **ít nhất một kiểu do vụ này tự đăng ký** (`TT.art.addStyles`, tên bắt đầu bằng `recipe_`), nên cặp sàn + tường không trùng vụ nào.

### 3.1 `rc_dining` — Dining room / Phòng ăn (phòng bắt đầu)
- Sàn `recipe_redtile` (gạch lục giác đỏ đất nung, mạch kem). Tường `#f4e2c0`, `wallStyle: 'recipe_wood'` (nửa dưới ốp gỗ nâu, nửa trên vàng kem, vài chiếc đèn lồng đỏ nhỏ).
- Cửa: `{ x: 19, y: 4, to: 'rc_kitchen', tx: 1, ty: 4, label: 'Kitchen' }`.
- Đồ đạc: `window` (3.6, 0.5, 2, 0.7, flat) và `window` (8.4, 0.5, 2, 0.7, flat) trên tường trên; **bàn cạnh cửa sổ** `table` (3.6, 2.2, 2, 1.1) + 2 `chair`; bàn bác Long `table` (9, 4.4, 1.8, 1); bàn bác Tư `table` (4, 5.8, 1.8, 1) + `stool` (2.6, 5.8) để gác chân; `counter` (16.4, 1.9, 3, 1) + `stool` (15, 2.9); `plant` (1.4, 7.3), `plant` (18.5, 7.3).
- Vật/người (thing):
  - `rc_wallmap` — tấm bản đồ phố đóng khung, prop mới `recipe_wallmap`, (13, 0.55, 1.8, 0.8, flat), **trên tường trên, bên trái quầy**.
  - `rc_vy` (2.0, 2.6) bên trái bàn cạnh cửa sổ; `rc_dad` (5.3, 2.6) bên phải bàn đó.
  - `rc_long` (10.6, 4.6) bên phải bàn giữa phòng.
  - `rc_tu` (5.6, 6.6) đứng tựa cạnh bàn ở góc dưới bên trái (chân bó bột).
  - `rc_oanh` (15.6, 3.6) đứng trước quầy, góc trên bên phải.
  - `rc_lan` (12.6, 6.4); `rc_phong` (14.4, 6.2), `when: ['!flag:khang_ran']`.

### 3.2 `rc_kitchen` — Kitchen / Nhà bếp
- Sàn `recipe_steel` (gạch vuông xám chống trơn, có chấm nổi). Tường `#e3ece9`, `wallStyle: 'tiles'`.
- Cửa: `{ x: 0, y: 4, to: 'rc_dining', tx: 18, ty: 4, label: 'Dining room' }`, `{ x: 4, y: 0, to: 'rc_store', tx: 4, ty: 1, label: 'Storeroom' }`, `{ x: 19, y: 5, to: 'rc_lane', tx: 1, ty: 5, label: 'Back door' }`.
- Đồ đạc: bếp lò lớn có hai nồi bốc hơi, prop mới `recipe_stove` (10.6, 1.6, 3, 1); `kcounter` (14, 1.6, 2.4, 0.9); `sink` (16.8, 1.6, 1.8, 1); `ktable` (9.6, 5, 3.2, 1.2); thùng rau gỗ `recipe_crate` (17.4, 7.2, 1.2, 0.8).
- Vật/người:
  - `rc_lock` — ổ khoá móc của cửa kho, prop mới `recipe_padlock` (5.4, 0.6, 0.6, 0.6, flat), **ngay bên phải cửa “Storeroom”**.
  - `rc_days` — lịch giao hàng ghim trên tường, prop `noticeboard` (7.2, 0.55, 1.4, 0.8, flat), **bên phải ổ khoá, bên trái bếp lò**.
  - `rc_bao` (12.2, 5) bên phải bàn bếp.
  - `rc_khang` (16.8, 5.8) gần cửa sau, `when: ['ch=1']` (sang chương 2 hắn đã đi mất).

### 3.3 `rc_store` — Storeroom / Nhà kho (tầng hầm)
- Sàn `recipe_cellar` (đá phiến sẫm, mấp mô). Tường `#7d6553`, `wallStyle: 'recipe_brick'` (gạch trần đỏ sẫm, vài mạng nhện nhỏ). Ánh sáng tối hơn các phòng khác nếu engine cho phép (không bắt buộc).
- Cửa: `{ x: 4, y: 0, to: 'rc_kitchen', tx: 4, ty: 1, label: 'Kitchen' }`.
- Đồ đạc: **cầu thang đá** đi xuống, prop mới `recipe_stairs` (4.5, 2.65, 2, 3.3, flat) từ chiếu nghỉ trên cùng (y≈1) xuống chân cầu thang (y≈4.3), có tay vịn bên trái; kệ đồ khô (hũ, chai, nồi) `recipe_pantry` (10, 1.4, 2.6, 0.9); bao gạo, túi bún `recipe_sacks` (13.6, 1.6, 2, 0.9); thùng rau `recipe_crate` (15, 6.6, 1.2, 0.8); bao gạo `recipe_sacks` (17.4, 6.5, 1.8, 0.9). (Không dùng `shelf`/`box` chung vì hình có sách và chữ OLD CLOTHES, không hợp với kho nhà hàng.)
- Vật:
  - `rc_bulb` — đui đèn gắn tường và bóng đèn treo, prop mới `recipe_bulb` (6.0, 0.5, 0.8, 0.8, flat), **trên tường, bên phải cửa vào, ngay trên đầu cầu thang**.
  - `rc_rug` — tấm thảm nhỏ thò ra mép bậc trên cùng, prop mới `recipe_steprug` (4.5, 1.55, 1.4, 0.6, flat), `when: ['flag:intro']` (để phim mở đầu không vẽ sẵn tấm thảm ở mép bậc), **ngay chỗ bạn bước vào**.
  - `rc_box` — hộp gỗ đựng sổ, mở nắp, trống trơn, prop mới `recipe_bookbox` (16.4, 1.5, 1.2, 0.8), góc trên bên phải.
  - `rc_paper` — mảnh giấy gấp đôi, prop `paper` (5.75, 1.95, 0.5, 0.4, flat), `when: ['beat:bulb_fix']`, **ở mép phải tấm thảm**.
  - `rc_crane` — con hạc giấy, prop mới `recipe_crane` (3.9, 3.0, 0.6, 0.5, flat), `when: ['beat:bulb_fix']`, **trên bậc thứ ba, phía bên trái cầu thang**.

### 3.4 `rc_lane` — Back lane / Hẻm sau dãy phố (ngoài trời)
- `outdoor: true`, sàn `recipe_cobble` (gạch cũ xám, rêu xanh ở kẽ), `around: 'house'` (lưng các ngôi nhà cũ). Tường `#cdbb98`.
- Cửa: `{ x: 0, y: 5, to: 'rc_kitchen', tx: 18, ty: 5, label: 'Tu’s Kitchen' }`.
- Đồ đạc: chồng thùng rau rỗng sau nhà hàng `recipe_crate` (2.4, 2.2, 1.4, 0.9); thùng rác `recipe_bin` (7.4, 1.6, 1, 0.8) và (11, 1.6, 1, 0.8); `path` dọc hẻm (10, 5, 16, 1.4, flat); cửa sau hiệu sách có biển “BOOKSHOP”, prop mới `recipe_backdoor` (16, 0.5, 1.6, 0.8, flat); biển mũi tên ra phố “NGUYEN DU ST. →” `recipe_streetsign` (18.4, 7, 0.8, 0.8).
- Vật/người:
  - `rc_greenbox` — thùng nhựa xanh lá có nắp, nằm trên mấy thùng rỗng, prop mới `recipe_greenbox` (17.6, 1.9, 1.3, 0.9), **cuối hẻm, bên phải cửa sau hiệu sách**. Có mặt từ đầu (chương 1 chỉ có `idle`): câu trả lời nằm ngay trước mắt.
  - `rc_phong2` — Phong thở hổn hển (15.4, 4.6), `npc: 'phong'`, `when: ['flag:khang_ran']`.

Bản đồ mạng hẻm: hẻm sau chạy từ cửa sau nhà hàng tới lưng hiệu sách (cùng một dãy nhà), ra phố Nguyễn Du ở đầu bên phải.

---

## 4. Cảnh mở đầu (`C.opening`)

- `room: 'rc_store'`, `when: ['Saturday, 11:05 am', 'Thứ Bảy, 11 giờ 05 sáng']`, `light: 0.15`.
- `cast`: `culprit: { x: 4.5, y: 1.0, dir: 'down', hidden: true }` (bóng đen thường, không dùng `shadow: 'big'`); `tu: { x: 4.5, y: 1.0, dir: 'down', hidden: true }`.
- `items`: `book: { prop: 'recipe_redbook', x: 16.4, y: 1.6, w: 0.5, h: 0.3, lift: 0.6 }` (trong hộp gỗ); `rug: { prop: 'recipe_flatrug', x: 6.3, y: 1.45, w: 1.2, h: 0.45 }` (lúc đầu nằm **cạnh cửa**, trên chiếu nghỉ).
- Các bước:
  1. `['line', 'Saturday morning. Mr. Tu is in the dining room with a friend.', 'Sáng thứ Bảy. Bác Tư đang ngồi ngoài phòng ăn với một người bạn.']`
  2. `['sfx', 'click']`, `['wait', 0.4]`, `['sfx', 'click']`
  3. `['line', 'Click… click… Somebody opens the storeroom door with a thin wire.', 'Cạch… cạch… Có người mở cửa kho bằng một sợi dây thép nhỏ.']`
  4. `['sfx', 'creak']`, `['show', 'culprit']`, `['sfx', 'tense']`
  5. `['walk', 'culprit', [[4, 3], [6, 4.6], [15.6, 2.4]], 2.4]`
  6. `['take', 'culprit', 'book']`, `['line', 'The red recipe book!', 'Cuốn sổ công thức màu đỏ!']`
  7. `['walk', 'culprit', [[6, 4.6], [4, 3], [5, 1.4]], 2.4]`
  8. `['line', 'The black figure stops under the light bulb…', 'Cái bóng đen dừng lại dưới bóng đèn…']`, `['light', 0.8]`
  9. `['line', 'Now the stairs are dark.', 'Giờ cầu thang tối om.']`
  10. `['put', 'rug', 4, 1.6]`, `['line', 'And the rug… now it is on the edge of the top step.', 'Còn tấm thảm… giờ nó nằm ngay mép bậc trên cùng.']`
  11. `['walk', 'culprit', [[4, 0.6]], 2]`, `['hide', 'culprit']`, `['sfx', 'creak']`, `['wait', 0.8]`
  12. `['line', 'Half past eleven. Mr. Tu comes for some rice noodles.', 'Mười một rưỡi. Bác Tư xuống kho lấy bún.']`
  13. `['show', 'tu']`, `['walk', 'tu', [[4, 1.5]], 1.4]`, `['sfx', 'click']`
  14. `['line', '“The light? No light!”', '“Đèn đâu? Không sáng!”']`
  15. `['together', ['wobble', 'rug'], ['walk', 'tu', [[4.4, 4.4]], 6], ['shake', 0.6]]`, `['sfx', 'thud']`
  16. `['line', 'Boom! Mr. Tu falls down the stairs.', 'Rầm! Bác Tư ngã xuống chân cầu thang.']`
  17. `['line', 'A doctor comes. His leg is in a cast, but he is OK.', 'Bác sĩ tới ngay. Chân bác phải bó bột, nhưng bác không sao.']`
  18. `['wait', 0.5]`, `['clear']`
- Không câu nào có chữ “Khang”. Dài khoảng 40 giây (phải nằm trong 15–50).
- **Khi dựng:** bản trên dài ~62 giây (quá 50). Bản đã dựng: câu ngắn hơn (`Saturday morning. Mr. Tu is in the dining room.` · `Click… click… A thin wire opens the storeroom door.` · `Then the light bulb…` · `And the rug… on the edge of the top step.` · `Half past eleven. Mr. Tu comes down.` · `His leg is in a cast, but he is OK.`), bỏ các `wait` thừa, kẻ gian đi nhanh hơn (tốc độ 4.5) theo đường `[[4.5, 3.2], [15.6, 2.4]]` rồi `[[4.5, 3.2], [5.4, 1.4]]`; tấm thảm là prop `recipe_flatrug` rồi `['put', 'rug', 4.5, 1.6]`, `['swap', 'rug', 'recipe_steprug']`. Dài ~48 giây.

---

## 5. Mở đầu (`C.intro`)

1. nar: `Trưa thứ Bảy. Như mọi tuần, Lan mang bánh mì tới nhà hàng Bếp nhà Tư ở góc phố Bạch Đằng và phố Trần Hưng Đạo, đi bộ từ tiệm bánh nhà Lan chỉ một lát là tới. Bạn và Phong đi cùng. Vừa bước vào, cả ba đã biết có chuyện.`
2. say lan: `This is Tu’s Kitchen. It is my favourite restaurant!` / `Đây là Bếp nhà Tư. Đây là nhà hàng tớ thích nhất!`
3. vocab `restaurant`
4. nar: `Bác Tư đứng tựa vào bàn, một chân bó bột trắng toát, cái mũ đầu bếp vẫn đội lệch trên đầu.`
5. say phong: `Mr. Tu! Your leg!` / `Bác Tư! Chân bác!`
6. say tu: `Ha! Don’t worry, kids. My leg is in a cast, but my mouth is OK!` / `Ha! Đừng lo, các cháu. Chân bác bó bột, chứ miệng bác có bó bột đâu!`
7. **ch `rc_q_cast`** (mcq nghe, `listen: 'My leg is in a cast, but my mouth is OK!'`, `speaker: 'tu'`) — `Nghe bác Tư nói. Bác muốn nói gì?`
   - ✔ `Chân bác bị bó bột, nhưng bác vẫn khoẻ, vẫn nói đùa được.`
   - ✘ `Miệng bác bị đau, bác không nói được.` — why: `Bác nói “my mouth is OK”: miệng bác vẫn ổn. Cái bị bó bột là cái chân (leg).`
   - ✘ `Bác vừa đá bóng xong nên mỏi chân.` — why: `Bác không nói gì về đá bóng. “My leg is in a cast” là chân bác đang bó bột.`
8. say lan: `Mr. Tu is the chef here. His noodle soup is very famous.` / `Bác Tư là đầu bếp ở đây. Món bún cá của bác nổi tiếng lắm.`
9. vocab `chef`
10. say tu: `But I have a bigger problem, detective. Come here.` / `Nhưng bác có một chuyện còn lớn hơn, thám tử ạ. Lại đây nào.`
11. say phong: `A case! We are a team again, detective. But this time, I want to find the thief first!` / `Có vụ án! Lại làm chung nhé, thám tử. Nhưng lần này tớ muốn tìm ra kẻ gian trước!`
12. `['flag', 'intro']`

---

## 6. Từng thứ trong phòng và các nhịp (beats)

Ký hiệu: **ch** = thử thách; `words` ghi các từ cốt lõi luyện trong thử thách.

### 6.1 Phòng ăn

#### `rc_tu` — Bác Tư (`npc: 'tu'`, label `Bác Tư`)
**Beat `tu_talk`** `when: ['ch=1']`
1. **ch `rc_o_tell`** (order) — vi: `Hỏi bác Tư: “Bác có thể kể cho cháu về cái cầu thang không ạ?”` — answer `Can you tell me about the stairs?`
2. say tu: `Every day at half past eleven, I go down to the storeroom for rice noodles.` / `Ngày nào cũng vậy, mười một rưỡi bác xuống kho lấy bún.`
3. say tu: `Today I switch on the light. Click, click… no light!` / `Hôm nay bác bật đèn. Tách, tách… không sáng!`
4. say tu: `My rug is always next to the door. But today my foot is on the rug, the rug moves, and… boom! I am at the foot of the stairs.` / `Tấm thảm của bác lúc nào cũng nằm cạnh cửa. Thế mà hôm nay chân bác giẫm lên thảm, thảm trượt, và… rầm! Bác nằm dưới chân cầu thang.`
5. nar: `Anh Bảo nghe tiếng động chạy xuống. Bác sĩ ở phòng khám đầu phố tới ngay và bó bột cho bác. Chân bác bị gãy, nhưng sáu tuần nữa là lành.`
6. say tu: `The doctor says: no football for six weeks. But I never play football! Ha ha!` / `Bác sĩ bảo: sáu tuần không được đá bóng. Nhưng bác có bao giờ đá bóng đâu! Ha ha!`
8. say tu: `But my real problem is my recipe book. It is not in the storeroom!` / `Nhưng chuyện lớn nhất là cuốn sổ công thức của bác. Nó không còn trong kho nữa!`
9. vocab `recipe`, `storeroom`
10. say tu: `It is a red book. It is my grandmother’s book. The recipe for our noodle soup is in it.` / `Đó là một cuốn sổ màu đỏ, của bà bác để lại. Công thức món bún cá của nhà bác nằm trong đó.`
11. **ch `rc_q_book`** (mcq, `words: ['recipe']`) — `What is in Mr. Tu’s red book?`
   - ✔ `the recipe for his noodle soup`
   - ✘ `photos of his grandmother` — why: `Cuốn sổ là của bà bác Tư, nhưng bên trong là công thức nấu ăn (recipe), không phải ảnh.`
   - ✘ `the money of the restaurant` — why: `Bác Tư không nói gì về tiền. Trong sổ là “the recipe for our noodle soup”: công thức món bún.`
12. say tu: `And there is one more thing. A big company wants to buy my restaurant: Quach Phat Company.` / `Còn chuyện này nữa. Một công ty lớn muốn mua nhà hàng của bác: Công ty Quách Phát.`
13. say lan: `Quach Phat? They want our bakery too!` / `Quách Phát ạ? Họ cũng muốn mua tiệm bánh nhà cháu!`
14. say tu: `I say no. This restaurant is older than me! It is sixty years old.` / `Bác nói không. Nhà hàng này còn già hơn cả bác! Nó sáu mươi tuổi rồi.`
15. `['lesson', 'compare']`
16. **ch `rc_f_older`** (fill) — text `This restaurant is ___ than me.` — answer `older` — opts `['older', 'old', 'more old']` — why: `old là tính từ ngắn: thêm -er rồi “than”: older than. Không nói “more old”.`
17. say phong: `Sixty years! Mr. Tu, you are a very old… I mean, a very cool chef!` / `Sáu mươi năm! Bác Tư, bác là một đầu bếp rất già… à nhầm, rất ngầu!`
18. say tu: `Ha ha! Go and look at the stairs, kids. The storeroom is under the kitchen.` / `Ha ha! Đi xem cầu thang đi, các cháu. Nhà kho ở dưới nhà bếp.`

**Beat `tu_after`** `when: ['ch>=2']` (không có thử thách, để bác Tư có lời ở chương 2)
- say tu: `My leg is heavier than a bag of rice now! But my head is OK. Go, detective!` / `Giờ cái chân bác nặng hơn cả bao gạo! Nhưng đầu bác vẫn tỉnh. Đi đi, thám tử!`

idle: say tu: `I can’t walk, but I can talk!` / `Bác không đi được, nhưng nói thì vẫn được!`

#### `rc_lan` — Lan (`npc: 'lan'`)
**Beat `lan_talk`** `when: ['ch=1']`
1. say lan: `Every Saturday I bring bread here. Mr. Tu is a good friend of my family.` / `Thứ Bảy nào tớ cũng mang bánh mì tới đây. Bác Tư là bạn thân của nhà tớ.`
2. say lan: `Our bakery is quieter than before. Not many people come now.` / `Tiệm bánh nhà tớ dạo này vắng hơn trước. Bây giờ không còn nhiều người tới mua.`
3. vocab `quiet`
4. **ch `rc_f_quieter`** (fill, `words: ['quiet']`) — text `Our bakery is ___ than before.` — answer `quieter` — opts `['quieter', 'quiet', 'more quieter']` — why: `So sánh hơn của quiet là quieter (thêm -er). Đã có -er thì không thêm “more” nữa; còn “quiet” trơn thì chưa so sánh.`
5. say lan: `And now Mr. Tu… Why do the old shops in our street have so many problems?` / `Giờ lại tới bác Tư… Sao các cửa hàng cũ trên phố mình lại gặp nhiều chuyện thế?`
6. say phong: `Don’t be sad, Lan. We are detectives! We can help.` / `Đừng buồn, Lan. Bọn mình là thám tử mà! Bọn mình giúp được.`

idle ch1: say lan: `Mr. Tu’s noodle soup is my favourite.` / `Món bún cá của bác Tư là món tớ thích nhất.`
(Idle chung cho cả hai chương được.)

#### `rc_phong` — Phong (`npc: 'phong'`, `when: ['!flag:khang_ran']`)
idle: say phong: `I am fast, detective. Very fast!` / `Tớ nhanh lắm, thám tử. Rất nhanh!`

#### `rc_long` — Bác Long (`npc: 'long'`)
**Beat `long_talk`** `when: ['ch=1']`
1. say long: `Hello, detective! I’m having lunch. I often come here at eleven.` / `Chào thám tử! Bác đang ăn trưa. Bác hay tới đây lúc mười một giờ.`
2. say long: `At eleven the restaurant is quieter. At twelve it is more crowded.` / `Lúc mười một giờ nhà hàng yên tĩnh hơn. Đến mười hai giờ thì đông hơn.`
3. vocab `crowded`
4. **ch `rc_w_crowded`** (write, `words: ['crowded']`) — vi: `Viết câu: “Lúc mười hai giờ, nhà hàng đông hơn.”` — model `At twelve the restaurant is more crowded.` — accepted:
   - `{At twelve|At 12|At twelve o’clock|At 12:00}{|,} the restaurant{ is|’s} more crowded{| than at eleven}.`
   - `The restaurant{ is|’s} more crowded at {twelve|12|twelve o’clock}{| than at eleven}.`
   - `{At twelve|At 12}{|,} it{ is|’s} more crowded{| than at eleven}.`
   - `It{ is|’s} more crowded at {twelve|12}{| o’clock}{| than at eleven}.`
5. say long: `Today Tu sits with me from eleven to twenty past eleven. We talk about old Bach Dang Street.` / `Hôm nay ông Tư ngồi với bác từ mười một giờ đến mười một giờ hai mươi. Bọn bác nói chuyện phố Bạch Đằng ngày xưa.`
6. `['stmt', 'long_tu']`
7. say long: `Bao is here in the dining room all the time. He brings me tea. And that woman at the counter sits there all the time. She writes in a little book.` / `Cậu Bảo ở trong phòng ăn suốt, cậu ấy mang trà cho bác. Còn bà ngồi ở quầy kia thì ngồi đó suốt. Bà ấy cứ viết vào một cuốn sổ nhỏ.`
8. `['stmt', 'long_room']`
9. say phong: `A little book? Maybe it is the recipe book!` / `Một cuốn sổ nhỏ? Biết đâu đó là cuốn sổ công thức!`
10. say long: `I don’t think so, Phong. Her book is small and green.` / `Bác không nghĩ thế đâu, Phong. Sổ của bà ấy nhỏ và màu xanh lá.`

idle: say long: `The soup here is better than my soup at home.` / `Bún ở đây ngon hơn bún bác tự nấu ở nhà.`

#### `rc_oanh` — Cô Oanh (`npc: 'oanh'`, label `Cô Oanh`)
**Beat `oanh_talk`** `when: ['ch=1']`
1. say oanh: `Hello. I’m Oanh. I’m a cook too. My noodle shop is opposite this restaurant.` / `Chào cháu. Cô là Oanh. Cô cũng là đầu bếp. Quán bún của cô ở đối diện nhà hàng này.`
2. vocab `opposite`
3. **ch `rc_f_opposite`** (fill, `words: ['opposite']`) — text `Mrs. Oanh’s noodle shop is ___ Tu’s Kitchen. (đối diện)` — answer `opposite` — opts `['opposite', 'between', 'next']` — why: `“đối diện” (bên kia đường, ngay trước mặt) là opposite. between là ở giữa hai thứ; next phải đi với to: next to = sát bên cạnh.`
4. say oanh: `My shop is bigger and newer than this restaurant. But his soup is more famous than my soup. Why?` / `Quán của cô to hơn, mới hơn nhà hàng này. Thế mà bún của ông ấy lại nổi tiếng hơn bún của cô. Tại sao chứ?`
5. **ch `rc_q_famous`** (mcq nghe, `listen: 'My shop is bigger and newer than this restaurant. But his soup is more famous than my soup.'`, `speaker: 'oanh'`) — `Theo cô Oanh, nhà hàng của bác Tư hơn quán của cô ở điểm nào?`
   - ✔ `Món bún của bác Tư nổi tiếng hơn.`
   - ✘ `Nhà hàng của bác Tư to hơn.` — why: `Cô nói “My shop is bigger”: quán của CÔ mới to hơn. Bác Tư hơn ở chỗ bún “more famous”: nổi tiếng hơn.`
   - ✘ `Nhà hàng của bác Tư mới hơn.` — why: `Quán của cô Oanh “newer” (mới hơn). Nhà hàng bác Tư sáu mươi tuổi rồi. Bác hơn ở chỗ bún nổi tiếng hơn.`
6. say oanh: `I sit at the counter all morning. I drink tea and I taste the soup.` / `Cô ngồi ở quầy cả buổi sáng. Cô uống trà và nếm bún.`
7. `['stmt', 'oanh_counter']`
8. say phong: `Psst, detective! She wants his recipe! It is her!` / `Suỵt, thám tử! Bà ấy muốn có công thức của bác Tư! Chính là bà ấy!`
9. say oanh: `I can hear you, young man.` / `Cô nghe thấy đấy, chàng trai trẻ.`

**Beat `oanh_book`** `when: ['ch>=2']`
1. say oanh: `Here. This is my notebook. Read it, young detective.` / `Đây. Sổ tay của cô đấy. Đọc đi, thám tử nhí.`
2. `['doc', 'rc_oanh']`
3. **ch `rc_r_oanh`** (read, `doc: 'rc_oanh'`):
   - `rc_r_oanh1` — `Does Mrs. Oanh know the recipe?`
     - ✔ `No, she doesn’t. She has a lot of questions.`
     - ✘ `Yes, she does. It is in her notebook.` — why: `Sổ của cô toàn câu hỏi: “how much?”, “what are they?”, “WHY?”. Ai đã có cuốn công thức thì đâu cần đoán nữa.`
     - ✘ `Yes, she does. Mr. Tu tells her.` — why: `Nếu bác Tư đã kể cho cô thì cô đâu còn phải hỏi. Sổ của cô Oanh toàn những câu hỏi chưa có lời đáp.`
   - `rc_r_oanh2` — `What does she want to know?`
     - ✔ `the name of the small green leaves`
     - ✘ `the way to the bookshop` — why: `Sổ của cô không nói gì về hiệu sách. Cô hỏi “The small green leaves: what are they?”: mấy lá xanh nhỏ là lá gì.`
     - ✘ `the price of the soup` — why: `Cô không hỏi giá. Cô muốn biết mấy lá xanh nhỏ trong bún là lá gì, và bao nhiêu nước mắm.`
4. say me: `Phong, look. Her notebook is full of questions. A person with the recipe book doesn’t have these questions.` / `Phong, nhìn này. Sổ của cô ấy đầy câu hỏi. Ai có cuốn sổ công thức trong tay thì đâu còn phải hỏi những câu này.`
5. say phong: `Oh… right. Sorry, Mrs. Oanh.` / `Ồ… đúng thật. Cháu xin lỗi cô Oanh.`
6. say oanh: `Hmph. His soup is better than my soup. I want to know why, that’s all.` / `Hừ. Bún của ông ấy ngon hơn bún của cô. Cô chỉ muốn biết tại sao thôi.`

idle: say oanh: `Ginger? Fish sauce? What is his secret?` / `Gừng à? Nước mắm à? Bí quyết của ông ấy là gì nhỉ?`

#### `rc_vy` — Vy (`npc: 'vy'`) — không bắt buộc, không có thử thách
**Beat `vy_talk`** `when: ['ch=1']`
1. say phong: `Hi, Vy! Detective, this is Vy. She is in my class, 6B.` / `Chào Vy! Thám tử, đây là Vy. Bạn ấy học lớp 6B với tớ.`
2. say vy: `Hi.` / `Chào cậu.`
3. say vy: `My dad likes this restaurant. The soup here is better than the soup in the big hotels.` / `Bố tớ thích nhà hàng này. Bún ở đây ngon hơn bún ở mấy khách sạn lớn.`
4. nar: `Vy cúi xuống, gấp tiếp chiếc khăn giấy thành một con thuyền nhỏ. Người đàn ông mặc vest xám ngồi đối diện Vy vẫn đang nói điện thoại rất khẽ.`
5. say phong: `Vy is very quiet. She always folds paper: boats, frogs, stars…` / `Vy ít nói lắm. Bạn ấy lúc nào cũng gấp giấy: thuyền, ếch, ngôi sao…`

idle: nar `Vy mỉm cười ngại ngùng rồi lại cúi xuống gấp giấy.`

#### `rc_dad` — Người đàn ông mặc vest xám (`npc: 'greysuit'`, label `Người đàn ông mặc vest xám`)
idle: nar `Một người đàn ông mặc vest xám đang ăn trưa với Vy ở bàn cạnh cửa sổ. Ông nói điện thoại rất khẽ, không để ý tới ai.`
(Không có beat, không nói câu nào.)

#### `rc_wallmap` — Tấm bản đồ phố (prop `recipe_wallmap`, label `Bản đồ phố`)
**Beat `map_look`** `when: ['ch=1']`
1. nar: `Trên tường phòng ăn treo một tấm bản đồ phố nhỏ vẽ tay, đóng khung gỗ. Nhà hàng Bếp nhà Tư được đánh dấu bằng một ngôi sao đỏ.`
2. say lan: `Look, it is a map of our neighbourhood. Here is Tu’s Kitchen, with the red star.` / `Nhìn này, bản đồ khu phố mình đấy. Đây là Bếp nhà Tư, chỗ có ngôi sao đỏ.`
3. say lan: `There is a post office in Nguyen Du Street, and a café on the corner.` / `Bưu điện ở phố Nguyễn Du, còn quán cà phê thì ở góc phố.`
4. vocab `post_office`, `cafe`
5. say lan: `And here is our bakery, Hanh’s Bakery. The small yellow house is your house, detective!` / `Còn đây là tiệm bánh nhà tớ, tiệm bánh bà Hạnh. Ngôi nhà nhỏ màu vàng là nhà cậu đấy, thám tử!`
6. `['lesson', 'places']`
7. **ch `rc_q_map1`** (mcq, `art: 'rc_map'`, `words: ['opposite', 'post_office', 'cafe']`) — `Look at the map. Where is Lan’s bakery?`
   - ✔ `It is next to my house.`
   - ✘ `It is next to Tu’s Kitchen.` — why: `Giữa tiệm bánh và Bếp nhà Tư còn có hiệu sách nhỏ của ông Thanh, quán trà cô Kim và cả phố Trần Hưng Đạo. Tiệm bánh nhà Lan nằm sát bên cạnh ngôi nhà nhỏ màu vàng, nhà của bạn: next to my house.`
   - ✘ `It is opposite Tu’s Kitchen.` — why: `Đối diện Bếp nhà Tư, bên kia phố Bạch Đằng, là quán bún của cô Oanh. Tiệm bánh nhà Lan ở cùng phía phố, sát bên cạnh nhà bạn: next to my house.`
8. say phong: `I know this neighbourhood very well. I can read maps in the dark!` / `Khu này tớ thuộc như lòng bàn tay. Tớ đọc bản đồ trong bóng tối cũng được!`

**Beat `map_follow`** `when: ['ch>=2', 'clue:rc_note']` — xem mục Chương 2 (6.5).

idle: nar `Tấm bản đồ khu phố vẽ tay: phố Bạch Đằng, phố Nguyễn Du, phố Trần Hưng Đạo và các cửa hàng. Bếp nhà Tư ở góc phố Trần Hưng Đạo, có ngôi sao đỏ. Xa xa bên trái là dãy nhà cũ: nhà bạn, tiệm bánh bà Hạnh, hiệu sách ông Thanh và quán trà cô Kim.`

### 6.2 Nhà bếp

#### `rc_bao` — Anh Bảo (`npc: 'bao'`, label `Anh Bảo`)
**Beat `bao_talk`** `when: ['ch=1']`
1. say bao: `Hi. I’m Bao. I’m the waiter here. Today I cook too, because Mr. Tu can’t.` / `Chào em. Anh là Bảo, phục vụ bàn ở đây. Hôm nay anh nấu bếp luôn, vì bác Tư không đứng bếp được.`
2. vocab `waiter`
3. **ch `rc_o_time`** (order, `words: ['storeroom']`) — vi: `Hỏi anh Bảo: “Anh dọn nhà kho lúc mấy giờ?”` — answer `What time do you clean the storeroom?`
4. say bao: `I clean it at nine every morning. Today at nine, the light is OK and the rug is next to the door.` / `Sáng nào anh cũng dọn lúc chín giờ. Chín giờ hôm nay đèn vẫn sáng, thảm vẫn nằm cạnh cửa.`
5. `['stmt', 'bao_nine']`
6. say bao: `I have the second key. Here it is, on my belt.` / `Anh giữ chiếc chìa khoá thứ hai. Nó đây, đeo ở thắt lưng anh.`
7. say phong: `Aha! He has a key! Bao is the thief!` / `A ha! Anh ấy có chìa khoá! Anh Bảo là kẻ trộm!`
8. say bao: `No! From eleven, I’m in the dining room all the time! Ask Mr. Long.` / `Không! Từ mười một giờ anh ở ngoài phòng ăn suốt! Em cứ hỏi bác Long.`
9. say bao: `And I don’t want Mr. Tu’s book. I want to learn from Mr. Tu. I want to be a chef one day.` / `Mà anh đâu cần cuốn sổ của bác Tư. Anh muốn được bác dạy. Anh muốn một ngày nào đó thành đầu bếp.`

**Beat `bao_veg`** `when: ['ch>=2']` — xem 6.5.

idle: say bao: `The kitchen is hotter than the dining room!` / `Trong bếp nóng hơn ngoài phòng ăn nhiều!`

#### `rc_khang` — Anh giao rau (`npc: 'khang'`, label `Anh giao rau`, `when: ['ch=1']`)
**Beat `veg_talk`** `when: ['ch=1']`
1. nar: `Cạnh cửa sau có một người đàn ông đội mũ lưỡi trai đen, mặc áo khoác tối màu. Anh ta cúi xuống nhìn quanh gầm bàn, như đang tìm gì đó.`
2. say me: `Excuse me. Who are you?` / `Xin lỗi. Anh là ai ạ?`
3. say khang: `Me? I’m Khang. I’m the vegetable man. I bring vegetables here every Saturday.` / `Tôi á? Tôi là Khang. Tôi giao rau. Thứ Bảy nào tôi cũng mang rau tới đây.`
4. vocab `vegetables`
5. `['stmt', 'veg_saturday']`
6. say khang: `I’m looking for my pen. Is it under the table? No…` / `Tôi đang tìm cái bút. Ở dưới gầm bàn à? Không có…`
7. **ch `rc_o_cap`** (order) — vi: `Ghi vào sổ tay: “Anh ấy đang đội một chiếc mũ lưỡi trai đen.”` — answer `He is wearing a black cap.`
8. say khang: `That waiter has a key, you know. Ask him about it, kids.` / `Cái cậu phục vụ kia có chìa khoá đấy. Hỏi cậu ta đi, mấy đứa.`
9. say khang: `I’m busy. Go and play, kids.` / `Tôi bận lắm. Đi chơi đi, mấy đứa.`
10. say phong: `Play? We are detectives!` / `Chơi á? Bọn cháu là thám tử đấy!`

idle: say khang: `No pen here… Where is it?` / `Không thấy cái bút đâu… Nó ở đâu nhỉ?`

#### `rc_days` — Lịch giao hàng (prop `noticeboard`, label `Lịch giao hàng`)
**Beat `days_look`** `when: ['ch=1']`
1. nar: `Trên tường bếp ghim một tờ lịch giao hàng của nhà hàng.`
2. `['doc', 'rc_days']`
3. **ch `rc_r_days`** (read, `doc: 'rc_days'`, `words: ['vegetables']`):
   - `rc_r_days1` — `When does Mr. Ba bring vegetables?`
     - ✔ `on Monday and Thursday`
     - ✘ `on Saturday` — why: `Dòng Saturday chỉ có dấu gạch ngang: thứ Bảy không ai giao hàng cả.`
     - ✘ `every day` — why: `Lịch chỉ ghi rau ở hai dòng: Monday và Thursday. Không phải ngày nào cũng có.`
   - `rc_r_days2` — `What comes on Friday?`
     - ✔ `rice noodles`
     - ✘ `fish` — why: `Cá (fish) đến vào thứ Ba (Tuesday), do cô Liên giao. Thứ Sáu là bún (rice noodles).`
     - ✘ `vegetables` — why: `Rau đến vào thứ Hai và thứ Năm. Thứ Sáu là bún (rice noodles).`
4. say me: `Hmm. Nobody brings anything on Saturday.` / `Hừm. Thứ Bảy thì không ai giao gì cả.`
5. `['clue', 'rc_days']`

idle: nar `Lịch giao hàng: thứ Hai và thứ Năm rau (bác Ba), thứ Ba cá, thứ Sáu bún. Thứ Bảy để trống.`

#### `rc_lock` — Ổ khoá cửa kho (prop `recipe_padlock`, label `Ổ khoá cửa kho`)
**Beat `lock_look`** `when: ['ch=1', 'beat:long_talk']`
1. nar: `Bác Long đặt đũa xuống, đi theo bạn vào bếp. Bác cúi sát nhìn ổ khoá móc trên cửa kho.`
2. say long: `Look at these small lines on the lock. They are new. Somebody opens it with a thin wire.` / `Nhìn mấy vết xước nhỏ trên ổ khoá này. Vết còn mới. Có người mở nó bằng một sợi dây thép nhỏ.`
3. vocab `lock`, `wire`
4. say long: `I know this trick. I know it from my old job.` / `Bác biết mánh này. Bác từng thấy nó hồi còn làm việc cũ.`
5. **ch `rc_q_oldjob`** (mcq nghe, `listen: 'I know this trick. I know it from my old job.'`, `speaker: 'long'`, `words: ['lock', 'wire']`) — `Bác Long biết mánh mở khoá này từ đâu?`
   - ✔ `Từ công việc cũ của bác.`
   - ✘ `Từ một cuốn sách.` — why: `Bác không nói tới sách. “from my old job” là từ công việc cũ của bác.`
   - ✘ `Từ một bộ phim trên TV.` — why: `Bác không nói tới phim. “my old job” là công việc cũ của bác.`
6. say phong: `Your old job? What is your old job, Mr. Long?` / `Việc cũ ạ? Việc cũ của bác là gì thế, bác Long?`
7. say long: `Oh… that is a long story, Phong.` / `Ồ… chuyện dài lắm, Phong ạ.`
8. nar: `Bác Long mỉm cười rồi quay về bàn ăn. Bác không nói thêm gì nữa.`
9. `['clue', 'rc_lock']`

idle: nar `Ổ khoá móc trên cửa kho. Quanh lỗ khoá có mấy vết xước nhỏ còn mới.`

### 6.3 Nhà kho

#### `rc_bulb` — Bóng đèn cầu thang (prop `recipe_bulb`, label `Bóng đèn`)
**Beat `bulb_look`** `when: ['ch=1', 'beat:tu_talk']`
1. nar: `Cầu thang dẫn xuống tầng hầm tối om. Lan bật đèn pin điện thoại, soi lên bóng đèn trên tường.`
2. vocab `stairs`, `light_bulb`
3. say me: `Look at the light bulb. It is not broken.` / `Nhìn bóng đèn này. Nó không vỡ.`
4. say lan: `It is loose! Somebody turns it.` / `Nó bị lỏng! Có người vặn nó ra.`
5. **ch `rc_q_loose`** (mcq, `words: ['light_bulb', 'stairs']`) — `Bóng đèn không vỡ, chỉ bị vặn lỏng. Điều đó cho thám tử biết gì?`
   - ✔ `Somebody turns the bulb. Then there is no light on the stairs.`
   - ✘ `The bulb is very old.` — why: `Bóng đèn cũ thì có thể cháy, nhưng không tự lỏng ra được. Phải có người vặn nó.`
   - ✘ `Mr. Tu’s head breaks the bulb.` — why: `Bóng đèn không vỡ. Mà bác Tư ngã xuống dưới chứ không đụng lên trên.`
6. **ch `rc_w_bulb`** (write, `words: ['light_bulb']`) — vi: `Ghi vào sổ tay: “Bóng đèn bị lỏng.”` — model `The light bulb is loose.` — accepted:
   - `The {|light }bulb{ is|’s} loose{| now}.`
   - `The {|light }bulb {on the wall|above the stairs|on the stairs} is loose.`
   - `{The|This} light{ is|’s} loose.`
7. `['clue', 'rc_bulb']`

**Beat `bulb_fix`** `when: ['ch>=2']` — xem 6.5.

idle ch1: nar `Bóng đèn trên đầu cầu thang. Nó bị vặn lỏng nên không sáng.` (Nếu engine cho `idle` theo chương thì sau `bulb_fix`: `Bóng đèn đã được vặn chặt. Cầu thang sáng rõ.`; nếu không, dùng một câu chung: `Bóng đèn trên đầu cầu thang kho.`)

#### `rc_rug` — Tấm thảm (prop `recipe_steprug`, label `Tấm thảm`)
**Beat `rug_look`** `when: ['ch=1', 'beat:tu_talk']`
1. nar: `Ở đầu cầu thang có một tấm thảm nhỏ. Một nửa tấm thảm thò ra ngoài mép bậc trên cùng.`
2. vocab `rug`
3. say lan: `Mr. Tu says the rug is always next to the door. Now it is on the edge of the top step.` / `Bác Tư nói tấm thảm lúc nào cũng nằm cạnh cửa. Giờ nó lại nằm ở mép bậc trên cùng.`
4. **ch `rc_q_rug`** (mcq, `words: ['rug', 'stairs']`) — `Where is the rug now?`
   - ✔ `on the edge of the top step`
   - ✘ `next to the door` — why: `Đó là chỗ của tấm thảm mọi ngày. Bây giờ nó nằm ở mép bậc trên cùng.`
   - ✘ `under the shelf` — why: `Cái kệ ở tận góc kho, xa cầu thang. Tấm thảm đang ở mép bậc trên cùng.`
5. say phong: `In the dark, your foot is on the rug, and whoosh! Down the stairs!` / `Trong bóng tối, chân giẫm lên thảm thế là vèo! Lăn xuống cầu thang!`
6. `['clue', 'rc_rug']`

idle: nar `Tấm thảm nhỏ ở đầu cầu thang. Nó vốn phải nằm cạnh cửa.`

#### `rc_box` — Hộp đựng sổ (prop `recipe_bookbox`, label `Hộp gỗ`) — không bắt buộc
**Beat `box_look`** `when: ['ch=1']`
1. nar: `Trên chiếc tủ nhỏ ở góc kho có một hộp gỗ mở nắp. Bên trong trống trơn, chỉ còn một vệt sạch hình chữ nhật: chỗ cuốn sổ vẫn nằm.`
2. say me: `The recipe box is empty.` / `Hộp đựng sổ công thức trống không.`
idle: nar `Hộp gỗ trống. Cuốn sổ đỏ không còn ở đây.`

#### `rc_paper` và `rc_crane` — xem 6.5 (chỉ xuất hiện sau `bulb_fix`).
idle `rc_paper`: nar `Chỗ mảnh giấy rơi, sát mép tấm thảm.` · idle `rc_crane`: nar `Bậc thứ ba của cầu thang. Có một con hạc giấy trắng nằm ở đây.`

### 6.4 Hẻm sau

#### `rc_greenbox` — Thùng xanh (prop `recipe_greenbox`, label `Thùng màu xanh`)
**Beat `greenbox_look`** `when: ['ch>=2', 'flag:map_done']` — xem 6.5.
idle (trước đó): nar `Mấy thùng rau rỗng xếp chồng sau cửa sau hiệu sách. Cái trên cùng là một thùng nhựa xanh lá có nắp đậy.`

#### `rc_phong2` — Phong ở hẻm (`npc: 'phong'`, `when: ['flag:khang_ran']`)
**Beat `card_look`** `when: ['beat:greenbox_look']` — xem 6.5.
idle: say phong: `He is faster than me… but next time, I win!` / `Hắn nhanh hơn tớ… nhưng lần sau tớ thắng!`

### 6.5 Các nhịp của chương 2

#### `rc_bao` — Beat `bao_veg` `when: ['ch>=2']`
1. say bao: `Detective, that vegetable man… I don’t know him. Our vegetable man is Mr. Ba.` / `Thám tử ơi, cái người giao rau ấy… anh không quen. Người giao rau của nhà hàng là bác Ba cơ.`
2. say bao: `Mr. Ba comes on Monday and Thursday. Never on Saturday.` / `Bác Ba tới vào thứ Hai và thứ Năm. Không bao giờ vào thứ Bảy.`
3. **ch `rc_c_veg`** (contra) — q: `Có một lời khai trái với chứng cứ. Chọn lời khai đó và chứng cứ bác bỏ nó.`
   - `stmts: ['veg_saturday', 'bao_nine', 'oanh_counter']`, `evid: ['rc_days', 'rc_lock', 'rc_bulb', 'long_room']`, `stmt: 'veg_saturday'`, `ev: ['rc_days']`
   - why: `Khang nói thứ Bảy nào cũng mang rau tới. Nhưng lịch giao hàng ghi: rau đến vào thứ Hai và thứ Năm, do bác Ba giao; thứ Bảy không ai giao hàng. Anh ta nói dối!`
4. nar: `Bạn chạy ra cửa sau. Không còn ai cả. Người giao rau đã đi mất từ lúc nào.`
5. say tu: `Let me think. That man comes at a quarter to eleven. I say: wait, my money is in the dining room.` / `Để bác nghĩ xem. Người đó tới lúc mười giờ bốn lăm. Bác bảo: chờ chút, tiền để ngoài phòng ăn.`
6. say tu: `Then I sit with Long. At twenty past eleven, I pay the man and he goes out of the back door.` / `Rồi bác ngồi với ông Long. Mười một giờ hai mươi bác trả tiền, anh ta đi ra cửa sau.`
7. say tu: `At half past eleven, I go down the stairs… and boom.` / `Mười một rưỡi bác xuống cầu thang… và rầm.`
   (Bác Tư nói ba câu này qua cửa bếp; nếu cần, nar trước: `Bác Tư chống nạng ra tới cửa bếp.`)
8. **ch `rc_t_time`** (timeline) — items (đúng thứ tự):
   - `9:00` — `Bao cleans the storeroom. The light is OK.`
   - `10:45` — `The vegetable man comes to the kitchen.`
   - `11:00` — `Mr. Tu sits with Mr. Long. Nobody watches the kitchen.`
   - `11:20` — `Mr. Tu pays the man. The man goes out of the back door.`
   - `11:30` — `Mr. Tu goes down the stairs. There is no light.`
   - `12:00` — `Lan, Phong and the detective come with bread.`
9. say me: `From eleven to twenty past eleven, nobody watches the kitchen. Only the vegetable man is there.` / `Từ mười một giờ đến mười một giờ hai mươi, không ai trông bếp. Chỉ có người giao rau ở đó.`
10. say phong: `So it is him! Let’s catch him!` / `Vậy là hắn! Đi bắt hắn thôi!`
11. say me: `Wait, Phong. A lie is not proof. Let’s look at the stairs again, with the light on this time.` / `Khoan đã, Phong. Nói dối chưa phải là bằng chứng. Mình xem lại cầu thang đi, lần này bật đèn lên.`

#### `rc_bulb` — Beat `bulb_fix` `when: ['ch>=2']`
1. nar: `Bạn kiễng chân, vặn chặt bóng đèn. Tách! Đèn bật sáng.`
2. **ch `rc_o_bright`** (order, `words: ['stairs']`) — vi: `Xếp thành câu: “Bây giờ cầu thang sáng hơn.”` — answer `Now the stairs are brighter.` — also `['The stairs are brighter now.']`
3. say lan: `Look! There is a note next to the rug. And something white on the third step!` / `Nhìn kìa! Có một mảnh giấy cạnh tấm thảm. Còn trên bậc thứ ba có cái gì trắng trắng!`

#### `rc_paper` — Mảnh giấy (prop `paper`, label `Mảnh giấy`, `when: ['beat:bulb_fix']`)
**Beat `note_look`** `when: ['ch>=2']`
1. nar: `Sát mép tấm thảm có một mảnh giấy gấp đôi. Chắc nó rơi ra khỏi túi ai đó lúc người ấy cúi xuống kéo tấm thảm. Lúc nãy tối quá, không ai thấy.`
2. `['doc', 'rc_note']`
3. say me: `It is a note with directions. “Go out of the door. Turn left…”` / `Đây là một mảnh giấy chỉ đường. “Ra khỏi cửa. Rẽ trái…”`
4. say lan: `Look at the back of the paper.` / `Xem mặt sau tờ giấy đi.`
5. **ch `rc_q_noteback`** (mcq, `art: 'rc_note'`, `words: ['vegetables']`) — `Nhìn mặt sau mảnh giấy. Đây là giấy gì?`
   - ✔ `A delivery note from GREEN FIELD VEGETABLES.`
   - ✘ `A page of Mrs. Oanh’s notebook.` — why: `Sổ của cô Oanh màu xanh lá và toàn câu hỏi về món bún. Mặt sau tờ giấy này in chữ GREEN FIELD VEGETABLES: giấy giao rau.`
   - ✘ `A bill from Lan’s bakery.` — why: `Tiệm bánh nhà Lan không in chữ GREEN FIELD VEGETABLES. Đây là giấy giao rau.`
6. say phong: `Vegetables! The vegetable man!` / `Rau! Người giao rau!`
7. say me: `And the paper is next to the rug. The person with this paper moves the rug, and the paper falls out of a pocket.` / `Mà tờ giấy lại nằm sát mép tấm thảm. Người mang tờ giấy này đã kéo tấm thảm, và tờ giấy rơi ra khỏi túi.`
8. `['clue', 'rc_note']`

#### `rc_crane` — Con hạc (prop `recipe_crane`, label `Con hạc giấy`, `when: ['beat:bulb_fix', '!clue:rc_crane']`)
**Beat `crane_look`** `when: ['ch>=2']`
1. nar: `Trên bậc thứ ba có một con hạc gấp bằng giấy trắng. Trên cánh có một chữ in hoa viết bằng mực xanh.`
2. say me: `A paper crane! There is a word on it: OLD.` / `Một con hạc giấy! Trên đó có một chữ: OLD.`
4. say lan: `SAVE… THE… OLD. Save the old… what?` / `SAVE… THE… OLD. Cứu những… cái gì cũ?`
5. say phong: `The old restaurant? The old street? Who makes these cranes?` / `Nhà hàng cũ? Con phố cũ? Ai gấp mấy con hạc này nhỉ?`
6. nar: `Lúc nãy cầu thang tối quá, chẳng ai nhìn thấy con hạc. Bạn cẩn thận cất nó vào sổ tay.`
7. `['clue', 'rc_crane']`

#### `rc_wallmap` — Beat `map_follow` `when: ['ch>=2', 'clue:rc_note']`
1. nar: `Bạn mang mảnh giấy ra phòng ăn, đặt cạnh tấm bản đồ phố trên tường. Mảnh giấy không nói chỗ đó là đâu, chỉ có đường đi. Đây là một mật mã!`
2. `['lesson', 'directions']`
3. vocab `go_along`, `turn_left`, `turn_right`
4. say me: `We find the note in this restaurant. So we start here, at the red star.` / `Mình tìm thấy mảnh giấy ở nhà hàng này. Vậy mình bắt đầu từ đây, chỗ ngôi sao đỏ.`
5. say phong: `Easy! Go out of the door and turn left… this way, to Lan’s bakery!` / `Dễ ợt! Ra khỏi cửa rồi rẽ trái… lối này, về phía tiệm bánh nhà Lan!`
6. **ch `rc_q_door`** (mcq, `art: 'rc_map'`, `words: ['turn_left', 'turn_right']`) — `Bạn bước ra khỏi cửa Bếp nhà Tư, mặt quay ra phố Bạch Đằng. “Turn left” là đi về phía nào?`
   - ✔ `Towards the café and Nguyen Du Street.`
   - ✘ `Towards Lan’s bakery and Tran Hung Dao Street.` — why: `Đó là bên trái của tấm bản đồ, không phải bên trái của bạn. Ra khỏi cửa, mặt bạn quay xuống phố: tay trái chỉ về phía quán cà phê và phố Nguyễn Du.`
   - ✘ `Across the street to Mrs. Oanh’s shop.` — why: `Sang bên kia đường là đi thẳng, không phải rẽ trái.`
7. say lan: `Phong! You are looking at the map, not at the street!` / `Phong! Cậu đang nhìn theo tấm bản đồ, chứ không phải theo hướng mình đi ngoài phố!`
8. say phong: `Oops. My left… your left… OK, OK!` / `Ối. Trái của tớ… trái của cậu… Rồi, rồi!`
9. vocab `bookshop`
10. **ch `rc_q_place`** (mcq, `art: 'rc_map'`, `words: ['bookshop', 'go_along', 'turn_left', 'post_office', 'cafe']`) — `Đi theo cả mảnh giấy trên bản đồ. Nơi đó là đâu?`
    - ✔ `the bookshop`
    - ✘ `the flower shop` — why: `Cửa hàng hoa ở bên PHẢI phố Nguyễn Du, giữa ngân hàng và hiệu thuốc. Mảnh giấy nói “on your left, between the post office and the café”.`
    - ✘ `the toy shop` — why: `Tới cửa hàng đồ chơi là bạn đã rẽ phải ở cửa nhà hàng. Làm lại từ đầu: ra cửa, rẽ trái, đi dọc phố Bạch Đằng.`
    - ✘ `the café` — why: `Quán cà phê là một trong hai chỗ ở hai bên. Nơi cần tìm nằm GIỮA bưu điện và quán cà phê.`
11. **ch `rc_w_dir`** (write, `words: ['turn_left']`) — vi: `Chép lại một dòng của mật mã bằng tiếng Anh: “Rẽ trái vào phố Nguyễn Du.”` — model `Turn left into Nguyen Du Street.` — accepted: `['Turn left {into|onto|on|in|to|at} Nguyen Du{| Street| St}.', '{|Then }turn left {into|onto} Nguyen Du{| Street}.']`
12. say me: `It is the bookshop. “Go behind it. Look in the green box. 2 pm.”` / `Là hiệu sách. “Đi ra phía sau. Tìm trong cái thùng xanh. 2 giờ chiều.”`
13. say lan: `It is almost two o’clock! But wait, I know this neighbourhood. The back lane goes from the kitchen door to the back of the bookshop.` / `Gần hai giờ rồi! Nhưng khoan, tớ thuộc khu này. Con hẻm sau đi thẳng từ cửa bếp tới phía sau hiệu sách.`
14. **ch `rc_q_shorter`** (mcq, `art: 'rc_map'`, `words: ['bookshop']`) — `Nhìn bản đồ. Đường nào ngắn hơn để tới phía sau hiệu sách?`
    - ✔ `The way along the back lane is shorter.`
    - ✘ `The way along Bach Dang Street and Nguyen Du Street is shorter.` — why: `Đi theo hai con phố là phải vòng qua góc phố. Con hẻm sau đi thẳng từ cửa sau nhà hàng tới sau hiệu sách: ngắn hơn.`
    - ✘ `The way along Tran Hung Dao Street is shorter.` — why: `Phố Trần Hưng Đạo ở phía bên kia nhà hàng, ngược hướng với hiệu sách. Đi lối đó còn xa hơn.`
15. say phong: `Then let’s go! Run!` / `Thế thì đi thôi! Chạy!`
16. `['flag', 'map_done']`

#### `rc_greenbox` — Beat `greenbox_look` `when: ['ch>=2', 'flag:map_done']`
1. nar: `Cuối con hẻm, sau cửa sau hiệu sách, mấy thùng rau rỗng xếp chồng lên nhau. Cái trên cùng là một thùng nhựa xanh lá có nắp đậy.`
2. nar: `Bạn vừa tới nơi thì một người đàn ông từ phố Nguyễn Du rẽ vào hẻm: mũ lưỡi trai đen, áo khoác tối màu. Hắn cúi xuống nhấc cái thùng xanh.`
3. say me: `Stop! That box is not yours!` / `Dừng lại! Cái thùng đó không phải của anh!`
4. nar: `Người đàn ông giật mình, buông cái thùng rồi quay đầu chạy ra phố Nguyễn Du. Phong lao theo như một mũi tên.`
5. nar: `Bạn mở nắp thùng. Bên trong, dưới mấy lá rau héo, là một cuốn sổ bìa đỏ đã sờn góc.`
6. say lan: `Mr. Tu’s recipe book! It is here!` / `Cuốn sổ công thức của bác Tư! Nó đây rồi!`
7. `['clue', 'rc_book']`
8. `['flag', 'khang_ran']`

#### `rc_phong2` — Beat `card_look` `when: ['beat:greenbox_look']`
1. say phong: `Huff… huff… He is faster than me! He runs into the crowded street.` / `Hộc… hộc… Hắn chạy nhanh hơn tớ! Hắn lẩn vào phố đông người mất rồi.`
2. say phong: `But look. He drops this card.` / `Nhưng nhìn này. Hắn đánh rơi tấm thiếp này.`
3. **ch `rc_q_card`** (mcq, `art: 'rc_card'`) — `Read the card. Where does Khang work?`
   - ✔ `at Quach Phat Company`
   - ✘ `at Green Field Vegetables` — why: `Tấm thiếp ghi QUACH PHAT COMPANY. Hắn không phải người giao rau thật: lịch giao hàng ghi người giao rau là bác Ba.`
   - ✘ `at the bookshop` — why: `Tấm thiếp không nói gì về hiệu sách. Trên đó ghi QUACH PHAT COMPANY · Khang · Assistant.`
4. say me: `Khang! So the man in the black cap is Khang, the vegetable man!` / `Khang! Vậy kẻ đội mũ đen chính là Khang, anh giao rau!`
5. say lan: `Quach Phat… the company that wants our bakery and Mr. Tu’s restaurant!` / `Quách Phát… chính là công ty muốn mua tiệm bánh nhà tớ và nhà hàng của bác Tư!`
6. **ch `rc_w_works`** (write) — vi: `Ghi vào sổ tay: “Khang làm việc cho Công ty Quách Phát.”` — model `Khang works for Quach Phat Company.` — accepted: `['{Khang|He} works {for|at} {|the }Quach Phat{| Company}.', '{Khang|He} is an assistant {at|for} {|the }Quach Phat{| Company}.']`
7. say phong: `Look, I have the card, detective! This time I am a big help. Right?` / `Tớ nhặt được tấm thiếp đấy, thám tử! Lần này tớ giúp được nhiều lắm. Đúng không?`
8. say me: `Right, Phong. Thank you!` / `Đúng thế, Phong. Cảm ơn cậu!`
9. `['clue', 'rc_card']`

---

## 7. Manh mối (8, `C.clues`)

| id | en | vi | desc (tiếng Anh) | descVi | where |
|---|---|---|---|---|---|
| `rc_bulb` | loose light bulb | bóng đèn bị vặn lỏng | The light bulb above the storeroom stairs is not broken. It is loose: somebody turns it. With no light, the stairs are dark. | Bóng đèn trên cầu thang kho không vỡ. Nó bị lỏng: có người đã vặn nó ra. Không có đèn, cầu thang tối om. | Storeroom |
| `rc_rug` | rug on the top step | tấm thảm ở mép bậc trên cùng | The rug is always next to the door. Now it is on the edge of the top step. In the dark, a foot on this rug goes down the stairs. | Tấm thảm vốn luôn nằm cạnh cửa. Giờ nó nằm ở mép bậc trên cùng. Trong bóng tối, giẫm lên tấm thảm này là ngã xuống cầu thang. | Storeroom |
| `rc_lock` | lock with small lines | ổ khoá có vết xước nhỏ | There are small new lines on the storeroom lock. Somebody opens it with a thin wire, not with a key. | Trên ổ khoá kho có những vết xước nhỏ còn mới. Có người mở nó bằng một sợi dây thép nhỏ, không phải bằng chìa khoá. | Kitchen |
| `rc_days` | delivery list | lịch giao hàng | Mr. Ba brings vegetables on Monday and Thursday. Nobody brings anything on Saturday. | Bác Ba giao rau vào thứ Hai và thứ Năm. Thứ Bảy không ai giao hàng gì cả. | Kitchen |
| `rc_note` | paper of directions | mảnh giấy chỉ đường | A note with directions, next to the rug at the top of the stairs. On the back: GREEN FIELD VEGETABLES – DELIVERY NOTE. | Một mảnh giấy chỉ đường, sát mép tấm thảm ở đầu cầu thang. Mặt sau in: GREEN FIELD VEGETABLES – phiếu giao rau. | Storeroom |
| `rc_crane` | paper crane | con hạc giấy | A white paper crane on the third step of the storeroom stairs. There is a word on it in blue: OLD. | Một con hạc giấy trắng trên bậc thứ ba của cầu thang kho. Trên cánh có một chữ mực xanh: OLD (cũ). | Storeroom |
| `rc_book` | the red recipe book | cuốn sổ công thức màu đỏ | Mr. Tu’s recipe book is in a green vegetable box behind the bookshop. At two o’clock, a man in a black cap comes for this box. | Cuốn sổ công thức của bác Tư nằm trong một thùng rau màu xanh sau hiệu sách. Đúng hai giờ, một người đội mũ lưỡi trai đen tới lấy cái thùng này. | Back lane |
| `rc_card` | business card | danh thiếp | QUACH PHAT COMPANY · Khang · Assistant. The man in the black cap drops this card in the back lane. | QUACH PHAT COMPANY · Khang · Assistant (Công ty Quách Phát · Khang · Trợ lý). Người đội mũ đen đánh rơi tấm thiếp này ở hẻm sau. | Back lane |

Chữ trên danh thiếp phải **đúng y**: `QUACH PHAT COMPANY · Khang · Assistant`.

## 8. Lời khai (`C.statements`)

| id | who | en | vi |
|---|---|---|---|
| `bao_nine` | bao | I clean the storeroom at nine every morning. Today at nine, the light is OK and the rug is next to the door. | Sáng nào anh cũng dọn kho lúc chín giờ. Chín giờ hôm nay đèn vẫn sáng, thảm vẫn nằm cạnh cửa. |
| `long_tu` | long | Tu sits with me from eleven to twenty past eleven. | Ông Tư ngồi với bác từ mười một giờ đến mười một giờ hai mươi. |
| `long_room` | long | Bao and the woman at the counter are here in the dining room all the time. | Cậu Bảo và bà ngồi ở quầy kia lúc nào cũng ở trong phòng ăn. |
| `oanh_counter` | oanh | I sit at the counter all morning. I drink tea and I taste the soup. | Cô ngồi ở quầy cả buổi sáng. Cô uống trà và nếm bún. |
| `veg_saturday` | khang | I bring vegetables here every Saturday. | Thứ Bảy nào tôi cũng mang rau tới đây. |

## 9. Giấy tờ (`C.docs`)

**`rc_days`** — `kind: 'table'`, title `DELIVERIES — TU’S KITCHEN`, head `['Day', 'What', 'Who']`, rows:
`['Monday', 'vegetables', 'Mr. Ba (Green Field)']`, `['Tuesday', 'fish', 'Mrs. Lien']`, `['Thursday', 'vegetables', 'Mr. Ba (Green Field)']`, `['Friday', 'rice noodles', 'Mr. Son']`, `['Saturday', '—', '—']`.
vi: `['LỊCH GIAO HÀNG — BẾP NHÀ TƯ', 'Cột: Ngày · Hàng gì · Ai giao', 'Thứ Hai — rau — bác Ba (Green Field)', 'Thứ Ba — cá — cô Liên', 'Thứ Năm — rau — bác Ba (Green Field)', 'Thứ Sáu — bún — chú Sơn', 'Thứ Bảy — (không có)']`

**`rc_note`** — `kind: 'notice'`, title `NOTE`, lines:
1. `Go out of the door. Turn left.`
2. `Go along Bach Dang Street.`
3. `Turn left into Nguyen Du Street.`
4. `It is on your left, between the post office and the café.`
5. `Go behind it. Look in the green box.`
6. `2 pm`
7. `(On the back: GREEN FIELD VEGETABLES – DELIVERY NOTE)`

vi: `['MẢNH GIẤY', 'Ra khỏi cửa. Rẽ trái.', 'Đi dọc phố Bạch Đằng.', 'Rẽ trái vào phố Nguyễn Du.', 'Nó ở bên tay trái, giữa bưu điện và quán cà phê.', 'Đi ra phía sau nó. Tìm trong cái thùng xanh.', '2 giờ chiều', '(Mặt sau: GREEN FIELD VEGETABLES – phiếu giao rau)']`

**`rc_oanh`** — `kind: 'notice'`, title `MY NOTEBOOK — Tu’s noodle soup`, lines:
`['Fish: yes. A lot.', 'Ginger: more than in my soup?', 'Fish sauce: how much??', 'The small green leaves: what are they?', 'His soup is better than my soup. WHY?!']`
vi: `['SỔ TAY CỦA CÔ — Bún cá của ông Tư', 'Cá: có. Nhiều.', 'Gừng: nhiều hơn bún của mình?', 'Nước mắm: bao nhiêu??', 'Mấy lá xanh nhỏ: là lá gì?', 'Bún của ông ấy ngon hơn bún của mình. TẠI SAO?!']`

## 10. Hình vẽ (`art.js`)

Tranh manh mối (viewBox 160 × 120, như `cases/bracelet/art.js`), tên trong `TT.art.clues`:
- `rc_bulb`: cầu thang đá đi xuống chỗ tối; đui đèn trên tường, bóng đèn treo hơi nghiêng, không sáng, có vài vòng ren lộ ra; một vệt đèn pin vàng nhạt chiếu vào. (Đây cũng là ảnh bìa vụ.)
- `rc_rug`: bậc trên cùng nhìn nghiêng, tấm thảm đỏ kẻ sọc thò nửa ra ngoài mép; một vết khung mờ cạnh cửa: chỗ thảm vẫn nằm.
- `rc_lock`: ổ khoá móc to, quanh lỗ khoá có 4–5 vết xước bạc nhỏ; một sợi dây thép mảnh uốn cong vẽ mờ ở góc (gợi ý).
- `rc_days`: tờ lịch ghim trên tường, bảng 5 dòng như mục 9, dòng Saturday để trống.
- `rc_note`: mảnh giấy gấp đôi, chữ viết tay xanh đen 6 dòng như mục 9 (viết ngắn được); một góc dưới bị lật lên, thấy dải xanh lá in chữ `GREEN FIELD VEGETABLES`. **Câu hỏi `rc_q_noteback` cần nhìn rõ chữ này.**
- `rc_crane`: con hạc giấy trắng trên một bậc đá, chữ `OLD` mực xanh trên cánh (dùng lại hàm `crane` kiểu vụ bracelet).
- `rc_book`: thùng nhựa xanh lá mở nắp, mấy lá rau héo, cuốn sổ bìa đỏ sờn góc nằm giữa.
- `rc_card`: tấm danh thiếp trắng, nét gọn: dòng 1 `QUACH PHAT COMPANY` (đậm, có biểu tượng toà nhà cao nhỏ), dòng 2 `Khang`, dòng 3 `Assistant`. Có thể thêm một dấu giày bẩn ở mép thiếp.
- **`rc_map`** (bản đồ dùng trong `rc_q_map1`, `rc_q_door`, `rc_q_place`, `rc_q_shorter`; không phải manh mối, chỉ là tranh). Nên dùng viewBox lớn hơn (ví dụ 320 × 240) cho chữ đọc được. Hướng Bắc ở trên, có mũi tên “N”. Bố cục:
  - Đường màu xám có vạch trắng đứt: **BACH DANG STREET** nằm ngang, y 150–176, chạy hết chiều ngang. **TRAN HUNG DAO ST.** dọc, x 150–172, từ trên xuống dưới (cắt ngang Bạch Đằng). **NGUYEN DU ST.** dọc, x 256–278, từ trên xuống, gặp Bạch Đằng (ngã ba).
  - Dãy nhà cũ phía bắc phố Bạch Đằng, bên trái phố Trần Hưng Đạo (khớp với `00-chung.md`, vụ `pencil`, `headline`, `meeting`), từ trái sang: **ngôi nhà nhỏ màu vàng** của thám tử (mái đỏ, cửa xanh, không ghi chữ, x 6–34), **HANH’S BAKERY** (tiệm bánh nhà Lan, x 36–82, sát cạnh nhà thám tử), **THANH’S BOOKS** (hiệu sách nhỏ của ông Thanh, x 84–118), **KIM’S TEA** (x 120–148). Phía trên: cây xanh, la bàn “N”.
  - Khối nhà giữa (x 172–256), dọc phía bắc phố Bạch Đằng: **TU’S KITCHEN** ở góc phố Trần Hưng Đạo (x 176–226, ngôi sao đỏ ★, cửa ở cạnh dưới, x≈201), **CAFÉ** ở góc phố Nguyễn Du (x 228–256, y 104–150). Bếp nhà Tư **không** sát cạnh tiệm bánh: giữa hai nơi có hiệu sách ông Thanh, quán trà cô Kim và phố Trần Hưng Đạo.
  - Dọc phía tây phố Nguyễn Du (x 212–256), từ dưới lên: **CAFÉ** (y 104–150, chính là cái ở góc), **BOOKSHOP** (y 56–100), **POST OFFICE** (y 8–52). → hiệu sách nằm **giữa** bưu điện và quán cà phê, **bên tay trái** người đi lên phía bắc.
  - Hẻm sau: đường chấm màu be từ lưng Tu’s Kitchen (x 196, y 100) đi lên y 80 rồi sang phải tới lưng hiệu sách (x 212, y 80), chữ nhỏ “back lane”, cùng một khối nhà.
  - Phía đông phố Nguyễn Du (x 278–318), từ trên xuống: **BANK** (y 8–52, đối diện bưu điện), **FLOWER SHOP** (y 56–100, đối diện hiệu sách), **PHARMACY** (y 104–150).
  - Phía nam phố Bạch Đằng: **SUPERMARKET** (x 70–146, bên trái phố Trần Hưng Đạo); bên phải phố Trần Hưng Đạo: **OANH’S NOODLES** (x 176–226, y 178–212, ngay đối diện Tu’s Kitchen), ngay dưới nó **TOY SHOP** (x 176–226, y 215–238, nhìn ra phố Trần Hưng Đạo), **CLINIC** (x 230–290).
  - Kiểm tra lời giải: từ cửa Tu’s Kitchen quay mặt xuống phố → rẽ trái = sang đông → dọc Bạch Đằng → rẽ trái vào Nguyễn Du = lên bắc → bên trái, giữa POST OFFICE và CAFÉ = **BOOKSHOP** (chỉ một chỗ đúng). Rẽ nhầm sang phải ở cửa → sang tây, gặp ngay phố Trần Hưng Đạo → rẽ trái (xuống nam) → bên trái là OANH’S NOODLES rồi **TOY SHOP**. Nhầm “on your right” → **FLOWER SHOP** (giữa BANK và PHARMACY). `rc_q_door`: rẽ trái theo bên trái tấm bản đồ (sai) là sang tây, về phía phố Trần Hưng Đạo và xa hơn là tiệm bánh. `rc_q_map1`: tiệm bánh ở **sát cạnh nhà thám tử** (next to my house).

Đồ đạc mới (`TT.art.addProps`, tên `recipe_…`): `recipe_stairs` (flat), `recipe_bulb` (flat, trên tường), `recipe_steprug` (flat), `recipe_padlock` (flat), `recipe_stove`, `recipe_crate`, `recipe_greenbox`, `recipe_bin`, `recipe_backdoor` (flat, biển BOOKSHOP), `recipe_streetsign`, `recipe_wallmap` (flat, khung gỗ có bản đồ thu nhỏ và ngôi sao đỏ), `recipe_sacks`, `recipe_bookbox`, `recipe_crane` (flat, nhỏ), `recipe_redbook` (đồ vật cho phim).
Kiểu mới (`TT.art.addStyles`): sàn `recipe_redtile`, `recipe_steel`, `recipe_cellar`, `recipe_cobble`; tường `recipe_wood`, `recipe_brick`.
**Không đụng tới bản đồ thành phố thật** (`js/ui/city.js`): `rc_map` chỉ là một bức tranh.

---

## 11. Từ vựng cốt lõi (20, `C.vocab`)

| id | en | IPA | vi | ví dụ | dịch | forms |
|---|---|---|---|---|---|---|
| `restaurant` | restaurant | /ˈrestrɒnt/ | nhà hàng | Tu’s Kitchen is an old restaurant. | Bếp nhà Tư là một nhà hàng lâu đời. | restaurants |
| `chef` | chef | /ʃef/ | đầu bếp | Mr. Tu is the chef here. | Bác Tư là đầu bếp ở đây. | chefs |
| `recipe` | recipe | /ˈresəpi/ | công thức nấu ăn | The recipe is in the red book. | Công thức nằm trong cuốn sổ đỏ. | recipes |
| `storeroom` | storeroom | /ˈstɔːruːm/ | nhà kho | The rice is in the storeroom. | Gạo ở trong nhà kho. | storerooms |
| `stairs` | stairs | /steəz/ | cầu thang | The stairs are dark. | Cầu thang tối om. | |
| `light_bulb` | light bulb | /ˈlaɪt bʌlb/ | bóng đèn | The light bulb is loose. | Bóng đèn bị lỏng. | light bulbs, bulb, bulbs |
| `rug` | rug | /rʌɡ/ | tấm thảm nhỏ | The rug is next to the door. | Tấm thảm nằm cạnh cửa. | rugs |
| `lock` | lock | /lɒk/ | ổ khoá | There are small lines on the lock. | Trên ổ khoá có những vết xước nhỏ. | locks |
| `wire` | wire | /ˈwaɪə/ | dây thép, dây kim loại | A thin wire can open this lock. | Một sợi dây thép nhỏ có thể mở ổ khoá này. | wires |
| `waiter` | waiter | /ˈweɪtə/ | người phục vụ bàn | Bao is a waiter. | Anh Bảo là người phục vụ bàn. | waiters |
| `vegetables` | vegetables | /ˈvedʒtəblz/ | rau củ | Mr. Ba brings vegetables on Monday. | Bác Ba giao rau vào thứ Hai. | vegetable |
| `bookshop` | bookshop | /ˈbʊkʃɒp/ | hiệu sách | The bookshop is in Nguyen Du Street. | Hiệu sách ở phố Nguyễn Du. | bookshops |
| `post_office` | post office | /ˈpəʊst ɒfɪs/ | bưu điện | The post office is next to the bookshop. | Bưu điện ở cạnh hiệu sách. | post offices |
| `cafe` | café | /ˈkæfeɪ/ | quán cà phê | The café is on the corner. | Quán cà phê ở góc phố. | cafe, cafés, cafes |
| `go_along` | go along | /ɡəʊ əˈlɒŋ/ | đi dọc theo | Go along Bach Dang Street. | Đi dọc phố Bạch Đằng. | goes along |
| `turn_left` | turn left | /tɜːn ˈleft/ | rẽ trái | Turn left into Nguyen Du Street. | Rẽ trái vào phố Nguyễn Du. | turns left |
| `turn_right` | turn right | /tɜːn ˈraɪt/ | rẽ phải | Turn right at the café. | Rẽ phải ở quán cà phê. | turns right |
| `opposite` | opposite | /ˈɒpəzɪt/ | đối diện | Mrs. Oanh’s shop is opposite the restaurant. | Quán của cô Oanh ở đối diện nhà hàng. | |
| `crowded` | crowded | /ˈkraʊdɪd/ | đông đúc | At twelve the restaurant is more crowded. | Lúc mười hai giờ nhà hàng đông hơn. | |
| `quiet` | quiet | /ˈkwaɪət/ | yên tĩnh, vắng | The restaurant is quieter at eleven. | Lúc mười một giờ nhà hàng yên tĩnh hơn. | quieter |

Mỗi từ có bước `vocab` (xem các beat) và được luyện trong ít nhất một thử thách (`words`).

## 12. Bài học (3, `C.lessons`)

**`places` — Địa điểm trong phố và vị trí** (hiện ở `map_look`)
- body:
  - `Tên một số nơi trong phố: restaurant (nhà hàng), bakery (tiệm bánh), bookshop (hiệu sách), post office (bưu điện), café (quán cà phê), pharmacy (hiệu thuốc), bank (ngân hàng), clinic (phòng khám).`
  - `next to = sát bên cạnh · opposite = đối diện, ở bên kia đường · between A and B = ở giữa A và B · behind = phía sau · on the corner = ở góc phố`
  - `Tên phố đi với “in”: in Bach Dang Street = ở phố Bạch Đằng.`
  - `Hỏi: Where is the post office? — It’s in Nguyen Du Street, next to the bookshop.`
- examples: `['Lan’s bakery is next to my house.', 'Tiệm bánh nhà Lan ở ngay cạnh nhà tớ.']`, `['Mrs. Oanh’s shop is opposite Tu’s Kitchen.', 'Quán cô Oanh ở đối diện Bếp nhà Tư.']`, `['The bank is opposite the post office.', 'Ngân hàng ở đối diện bưu điện.']`, `['The café is on the corner.', 'Quán cà phê ở góc phố.']`
- quick `rc_lq_places`: `Quán cô Oanh ở bên kia đường, ngay trước mặt nhà hàng. Chọn câu đúng.` — ✔ `Mrs. Oanh’s shop is opposite the restaurant.` · ✘ `Mrs. Oanh’s shop is next to the restaurant.` (why: `next to là sát bên cạnh, cùng một phía đường. Bên kia đường, ngay trước mặt, là opposite.`) · ✘ `Mrs. Oanh’s shop is between the restaurant.` (why: `between cần hai chỗ: between A and B. Ở đây chỉ có một nhà hàng, và quán ở bên kia đường: opposite.`)

**`directions` — Chỉ đường** (hiện ở `map_follow`)
- body:
  - `Go along + tên phố = đi dọc theo phố: Go along Bach Dang Street.`
  - `Turn left / Turn right = rẽ trái / rẽ phải. Turn left into Nguyen Du Street = rẽ trái vào phố Nguyễn Du.`
  - `It’s on your left / on your right = nó ở bên tay trái / tay phải của bạn.`
  - `Mẹo: trái hay phải là tính theo hướng BẠN đang đi, không phải theo tấm bản đồ. Hãy tưởng tượng mình đang đứng trong bản đồ, mặt nhìn về phía trước.`
  - `Hỏi đường: How can I get to the bookshop? / Where is the bookshop?`
- examples: `['Go along Bach Dang Street.', 'Đi dọc phố Bạch Đằng.']`, `['Turn right at the café.', 'Rẽ phải ở quán cà phê.']`, `['It’s on your left, between the post office and the café.', 'Nó ở bên tay trái, giữa bưu điện và quán cà phê.']`, `['How can I get to the post office?', 'Cháu đi tới bưu điện thế nào ạ?']`
- quick `rc_lq_dir`: `“Rẽ phải” tiếng Anh là gì?` — ✔ `Turn right.` · ✘ `Turn left.` (why: `Turn left là rẽ trái. Rẽ phải là Turn right.`) · ✘ `Go along.` (why: `Go along là đi dọc theo (đi thẳng theo con phố), không phải rẽ.`)

**`compare` — So sánh hơn** (hiện ở `tu_talk`)
- body:
  - `Tính từ ngắn: thêm -er rồi “than”: old → older than, fast → faster than, quiet → quieter than.`
  - `Tận cùng 1 nguyên âm + 1 phụ âm thì gấp đôi phụ âm: big → bigger. Tận cùng -y thì đổi y thành i: busy → busier, heavy → heavier.`
  - `Tính từ dài: more + tính từ + than: more crowded than, more famous than.`
  - `Đặc biệt: good → better than.`
  - `Đã thêm -er thì không dùng more: không nói “more bigger”.`
- examples: `['This restaurant is older than me.', 'Nhà hàng này già hơn cả bác.']`, `['My shop is bigger than this restaurant.', 'Quán của cô to hơn nhà hàng này.']`, `['At twelve the restaurant is more crowded.', 'Lúc mười hai giờ nhà hàng đông hơn.']`, `['His soup is better than my soup.', 'Bún của ông ấy ngon hơn bún của cô.']`
- quick `rc_lq_cmp`: `Chọn câu đúng.` — ✔ `My shop is bigger than your shop.` · ✘ `My shop is more big than your shop.` (why: `big là tính từ ngắn: big → bigger, không dùng more.`) · ✘ `My shop is biger than your shop.` (why: `big tận cùng 1 nguyên âm + 1 phụ âm nên gấp đôi g: bigger.`)

---

## 13. Hai chương

### Chương 1 — `Accident or Not?` / `Tai nạn hay cố ý?`
**recap:** `Trưa thứ Bảy ở nhà hàng Bếp nhà Tư trên phố Bạch Đằng. Bác đầu bếp Tư ngã ở cầu thang kho, gãy chân (bác sĩ đã bó bột, bác không sao). Cuốn sổ công thức gia truyền màu đỏ biến mất khỏi kho. Bạn đi cùng Lan và Phong. Việc đầu tiên: hỏi chuyện mọi người và xem cầu thang kho.`

Goals (mỗi goal đúng 2 gợi ý; gợi ý thứ hai nói rõ bấm vào đâu):
1. `Hỏi chuyện bác Tư và Lan` — done `['beat:tu_talk', 'beat:lan_talk']`
   - `Bác Tư là người bị ngã. Bác đang ở ngay trong phòng ăn. Lan cũng ở đó.`
   - `Trong phòng ăn, bấm vào bác Tư (đội mũ đầu bếp trắng, đứng cạnh chiếc bàn ở góc dưới bên trái). Rồi bấm vào Lan (áo hồng, ở phía dưới, giữa phòng).`
2. `Hỏi bác Long, cô Oanh và xem tấm bản đồ phố trên tường` — done `['beat:long_talk', 'beat:oanh_talk', 'beat:map_look']`
   - `Lúc bác Tư ngã, ai đang ở trong phòng ăn? Hỏi những người ngồi ăn ở đây. Tấm bản đồ cũng sẽ có ích.`
   - `Bấm vào bác Long (mũ xanh, bên phải chiếc bàn giữa phòng), rồi cô Oanh (đứng trước quầy, góc trên bên phải), rồi tấm bản đồ khung gỗ trên tường trên, bên trái quầy.`
3. `Xem cầu thang kho: bóng đèn và tấm thảm` — done `['clue:rc_bulb', 'clue:rc_rug']`
   - `Nhà kho ở dưới nhà bếp. Vào bếp, rồi đi qua cửa “Storeroom”.`
   - `Phòng ăn → cửa “Kitchen” ở tường bên phải → cửa “Storeroom” ở tường trên, bên trái. Trong kho, bấm vào bóng đèn trên tường bên phải cửa, rồi bấm vào tấm thảm ở bậc trên cùng.`
4. `Trong bếp: hỏi anh Bảo, người giao rau, và đọc lịch giao hàng` — done `['beat:bao_talk', 'beat:veg_talk', 'clue:rc_days']`
   - `Trong bếp có hai người: anh phục vụ và một người lạ đội mũ đen. Trên tường còn có tờ lịch giao hàng.`
   - `Trong bếp, bấm vào anh Bảo (tạp dề đen, bên phải bàn bếp), rồi người đội mũ đen gần cửa sau ở bên phải, rồi tờ giấy ghim trên tường trên, bên trái bếp lò.`
5. `Cùng bác Long xem ổ khoá cửa kho` — done `['clue:rc_lock']`
   - `Bác Long rất tinh mắt. Hỏi chuyện bác Long trong phòng ăn trước, rồi bác sẽ đi xem ổ khoá cùng bạn.`
   - `Trong bếp, bấm vào ổ khoá móc ngay bên phải cửa “Storeroom” (tường trên, bên trái).`

**end (chương 1):**
1. nar: `Mọi người quay lại phòng ăn. Phong đứng giữa phòng, chống nạnh.`
2. say phong: `Easy! Bao has a key. He opens the storeroom and he takes the book. Bao is the thief!` / `Dễ ợt! Anh Bảo có chìa khoá. Anh ấy mở kho rồi lấy cuốn sổ. Anh Bảo là kẻ trộm!`
3. say bao: `No! Please, no!` / `Không! Không phải anh đâu!`
4. **ch `rc_q_phong1`** (mcq, `words: ['lock', 'wire']`) — `Manh mối nào cho thấy Phong đoán SAI?`
   - ✔ `There are small lines on the lock: somebody opens it with a thin wire.`
   - ✘ `The light bulb is loose.` — why: `Bóng đèn lỏng cho biết có người cố ý làm tối cầu thang, nhưng không cho biết người đó có chìa khoá hay không.`
   - ✘ `Nobody brings vegetables on Saturday.` — why: `Lịch giao hàng nói về người giao rau, không nói gì về anh Bảo và chiếc chìa khoá.`
5. say me: `Bao has a key, Phong. A person with a key doesn’t need a wire. And Mr. Long sees Bao in the dining room.` / `Anh Bảo có chìa khoá mà, Phong. Có chìa khoá thì cần gì dây thép. Với lại bác Long thấy anh Bảo ở phòng ăn suốt.`
6. say phong: `Hmm… OK. Sorry, Bao.` / `Hừm… Thôi được. Em xin lỗi anh Bảo.`
7. **ch `rc_q_accident`** (mcq, `words: ['light_bulb', 'rug']`) — `Vậy bác Tư ngã là tai nạn, hay có người cố ý?`
   - ✔ `Có người cố ý: ai đó vặn lỏng bóng đèn và kéo tấm thảm ra mép bậc.`
   - ✘ `Tai nạn: bóng đèn cũ tự hỏng.` — why: `Bóng đèn không hỏng, chỉ bị vặn lỏng. Anh Bảo nói lúc chín giờ đèn vẫn sáng.`
   - ✘ `Tai nạn: bác Tư đi vội quá.` — why: `Ngày nào bác cũng đi cầu thang này. Hôm nay khác ở chỗ đèn bị vặn lỏng và tấm thảm bị dời khỏi chỗ cũ: có người làm.`
8. say tu: `On purpose? Who wants my book? And who wants me at the foot of the stairs?` / `Cố ý ư? Ai muốn lấy sổ của bác? Mà ai lại muốn bác nằm dưới chân cầu thang?`
9. say phong: `I know! Mrs. Oanh! She wants your recipe!` / `Cháu biết rồi! Cô Oanh! Cô ấy muốn có công thức của bác!`
10. say oanh: `Me?! Then read my notebook, young man!` / `Cô á?! Thế thì đọc sổ của cô đi, chàng trai!`
11. nar: `Lúc ấy không ai để ý: người giao rau đội mũ đen đã lặng lẽ đi mất qua cửa sau.`
12. `['chapter']`

### Chương 2 — `The Paper of Directions` / `Mảnh giấy chỉ đường`
**recap:** `Bóng đèn cầu thang kho bị vặn lỏng, tấm thảm bị kéo ra mép bậc: có người cố ý làm bác Tư ngã. Ổ khoá kho bị mở bằng dây thép, nên không phải anh Bảo (anh có chìa khoá, và bác Long thấy anh ở phòng ăn). Phong lại nghi cô Oanh. Người giao rau tên Khang nói thứ Bảy nào cũng giao rau, và giờ anh ta đã biến mất qua cửa sau.`

Goals:
1. `Đọc sổ tay của cô Oanh, rồi hỏi anh Bảo về người giao rau` — done `['beat:oanh_book', 'beat:bao_veg']`
   - `Cô Oanh đòi bạn đọc sổ tay của cô. Còn anh Bảo thì biết rõ ai là người giao rau của nhà hàng.`
   - `Trong phòng ăn, bấm vào cô Oanh (trước quầy, góc trên bên phải). Rồi vào bếp, bấm vào anh Bảo (bên phải bàn bếp).`
2. `Bật lại đèn cầu thang kho và xem kỹ các bậc` — done `['clue:rc_note', 'clue:rc_crane']`
   - `Lúc nãy cầu thang tối quá. Có đèn rồi, biết đâu bạn thấy điều mới.`
   - `Vào kho, bấm vào bóng đèn trên tường bên phải cửa để vặn chặt. Rồi bấm vào mảnh giấy cạnh tấm thảm và con hạc ở phía trái bậc thứ ba của cầu thang.`
3. `Giải mật mã: đi theo mảnh giấy trên bản đồ phố` — done `['beat:map_follow']`
   - `Mảnh giấy chỉ có đường đi. Bắt đầu từ nhà hàng (ngôi sao đỏ) và nhớ: trái phải tính theo hướng bạn đi.`
   - `Trong phòng ăn, bấm vào tấm bản đồ khung gỗ trên tường trên, bên trái quầy.`
4. `Ra hẻm sau, tìm cái thùng xanh sau hiệu sách` — done `['clue:rc_book', 'clue:rc_card']`
   - `Lan nói hẻm sau đi thẳng từ cửa bếp tới phía sau hiệu sách. Nhanh lên, gần 2 giờ rồi!`
   - `Trong bếp, đi qua cửa “Back door” ở tường bên phải. Ở hẻm, đi tới cuối bên phải, bấm vào thùng xanh lá cạnh cửa có biển BOOKSHOP. Sau đó bấm vào Phong.`

**end (chương 2):**
1. nar: `Bạn ôm cuốn sổ đỏ chạy về phòng ăn. Bác Tư đỡ lấy cuốn sổ, tay run run.`
2. say tu: `My grandmother’s book! Thank you, kids!` / `Cuốn sổ của bà bác! Cảm ơn các cháu!`
3. say tu: `But tell me, detective. Who takes it? Who turns my bulb and moves my rug?` / `Nhưng nói bác nghe, thám tử. Ai lấy nó? Ai vặn bóng đèn và kéo tấm thảm của bác?`
4. nar: `Trước khi trả lời bác Tư, hãy mở sổ tay vụ án và xem lại các manh mối: bóng đèn lỏng, tấm thảm, ổ khoá có vết dây thép, lịch giao hàng, mảnh giấy chỉ đường, con hạc giấy, cuốn sổ trong thùng xanh, tấm danh thiếp. Rồi chọn người đã làm và manh mối chứng minh điều đó.`
5. **ch `rc_who`** (accuse):
   - q: `Ai đã bày bẫy ở cầu thang và lấy cuốn sổ công thức? Manh mối nào chứng minh?`
   - whoQ: `1. Ai đã bày bẫy ở cầu thang và lấy cuốn sổ?`
   - who: `['bao', 'oanh', 'khang']`, culprit: `khang`
   - evid: `['rc_bulb', 'rc_rug', 'rc_lock', 'rc_days', 'rc_note', 'rc_crane', 'rc_book', 'rc_card']` (đủ 8, theo thứ tự tìm thấy)
   - ev: `['rc_note', 'rc_book', 'rc_card']`
   - whyWho:
     - `bao`: `Anh Bảo có chìa khoá, đâu cần dây thép; thế mà ổ khoá có vết dây thép. Bác Long còn thấy anh Bảo ở phòng ăn suốt, khi bếp không có ai trông.`
     - `oanh`: `Cô Oanh ngồi ở quầy suốt buổi, bác Long nhìn thấy. Sổ tay của cô toàn câu hỏi về món bún: người đã có cuốn công thức thì không phải đoán nữa.`
   - whyEv: `Manh mối này chưa nối thẳng một người với tấm thảm hay cuốn sổ. Hãy tìm manh mối cho thấy ai làm rơi tờ giấy cạnh tấm thảm, hoặc ai tới lấy cái thùng xanh.`
   - whyE:
     - `rc_bulb`: `Bóng đèn lỏng cho biết có người cố ý làm tối cầu thang, nhưng chưa cho biết người đó là ai.`
     - `rc_rug`: `Tấm thảm bị kéo ra mép bậc cho biết có người cố ý, nhưng chưa cho biết ai làm.`
     - `rc_lock`: `Vết dây thép cho biết người mở kho không có chìa (nên không phải anh Bảo), nhưng chưa chỉ ra là ai.`
     - `rc_days`: `Lịch giao hàng cho thấy Khang nói dối về ngày giao rau. Nói dối thì đáng ngờ, nhưng chưa chứng minh anh ta lấy cuốn sổ.`
     - `rc_crane`: `Con hạc giấy là của một người bí ẩn khác. Nó không cho biết ai lấy cuốn sổ.`
   - why: `Đúng rồi! Mảnh giấy chỉ đường nằm cạnh tấm thảm bị kéo, và nó được viết trên mặt sau một phiếu giao rau GREEN FIELD: người kéo tấm thảm mang giấy giao rau. Mảnh giấy dẫn tới cái thùng xanh có cuốn sổ, và đúng 2 giờ, kẻ đội mũ đen tới lấy thùng, bỏ chạy, đánh rơi danh thiếp: QUACH PHAT COMPANY · Khang · Assistant. Đó là Khang, “người giao rau” giả!`
6. **ch `rc_q_why`** (mcq) — `Vì sao Khang làm vậy?`
   - ✔ `Quach Phat wants Mr. Tu’s restaurant. With no recipe and no chef, the restaurant can close.`
   - ✘ `Khang wants to be a chef.` — why: `Người muốn làm đầu bếp là anh Bảo, và anh ấy muốn học bác Tư chứ không lấy trộm. Khang làm cho Công ty Quách Phát, công ty đang muốn mua nhà hàng.`
   - ✘ `Khang wants to sell vegetables to Mr. Tu.` — why: `Khang không phải người giao rau thật: người giao rau của nhà hàng là bác Ba, vào thứ Hai và thứ Năm.`
7. nar: `Thì ra Khang giả làm người giao rau. Lúc bác Tư ra phòng ăn ngồi với bác Long, hắn dùng một sợi dây thép nhỏ mở ổ khoá kho, lấy cuốn sổ đỏ giấu vào thùng rau rỗng. Rồi hắn vặn lỏng bóng đèn và kéo tấm thảm ra mép bậc, để bác Tư ngã, nhà hàng phải đóng cửa.`
8. nar: `Khang không quen phố này nên chép đường đi ra mặt sau một tờ phiếu giao rau. Tờ giấy rơi khỏi túi lúc hắn cúi xuống kéo tấm thảm. Hắn quay lại “tìm cái bút” mà không thấy. Hắn đem thùng giấu sau hiệu sách, đúng 2 giờ quay lại lấy, và gặp các thám tử.`
9. say long: `I’m calling the police now. They can find this Khang.` / `Bác gọi công an ngay đây. Họ sẽ tìm ra cái anh Khang này.`
10. say long: `A thin wire, a black cap, a big company… I don’t like this, detective. Be careful.` / `Một sợi dây thép, một cái mũ đen, một công ty lớn… Bác không thích chuyện này chút nào, thám tử ạ. Cẩn thận đấy.`
11. say oanh: `Tu, I’m sorry. I’m very nosy, but I’m not a thief.` / `Ông Tư, tôi xin lỗi. Tôi tò mò quá thật, nhưng tôi không phải kẻ trộm.`
12. say tu: `It’s OK, Oanh. Come and cook with me on Monday. I can’t walk, but I can talk!` / `Không sao đâu, bà Oanh. Thứ Hai sang nấu với tôi. Tôi không đi được, nhưng nói thì được!`
13. say bao: `And me, Mr. Tu?` / `Còn cháu thì sao ạ, bác Tư?`
14. say tu: `You too, Bao. You are my legs now!` / `Cả cháu nữa, Bảo. Giờ cháu là đôi chân của bác!`
15. say phong: `He is faster than me, detective. But we are a good team. Right?` / `Hắn chạy nhanh hơn tớ, thám tử ạ. Nhưng bọn mình là một đội ăn ý. Đúng không?`
16. say me: `Right, Phong. A good team.` / `Đúng thế, Phong. Một đội ăn ý.`
17. nar: `Ở bàn cạnh cửa sổ, Vy lặng lẽ gấp lại chiếc khăn giấy. Người đàn ông mặc vest xám đứng dậy ra quầy trả tiền, không nói một lời.`
18. say lan: `Mr. Tu’s restaurant is OK now. But Quach Phat wants our bakery too…` / `Nhà hàng của bác Tư ổn rồi. Nhưng Quách Phát cũng muốn mua tiệm bánh nhà tớ…`
19. nar: `Cuốn sổ đã về với bác Tư, sáu tuần nữa chân bác sẽ lành. Nhưng Khang chạy thoát, và cái tên Quách Phát lại xuất hiện. Con hạc thứ ba ghi chữ OLD. Hãy xem Bảng điều tra ở nhà bạn.`
20. `['finish']`

---

## 14. Lời giải gọn (để kiểm tra tính công bằng)

| Câu hỏi | Trả lời bằng manh mối trong sổ tay |
|---|---|
| Tai nạn hay cố ý? | `rc_bulb` (đèn không vỡ, chỉ lỏng) + `rc_rug` (thảm rời chỗ cũ) + lời anh Bảo `bao_nine` (9 giờ mọi thứ còn bình thường) → cố ý, trong khoảng 9:00–11:30. |
| Anh Bảo? | `rc_lock`: người mở kho dùng dây thép, tức là **không có chìa**; anh Bảo có chìa. `long_room`: anh ở phòng ăn suốt. Thật thà, muốn học nghề. |
| Cô Oanh? | `long_room`/`oanh_counter`: ngồi ở quầy suốt. Sổ `rc_oanh`: vẫn còn **đoán** công thức → không có cuốn sổ. Muốn biết bí quyết là thật (nghi ngờ trung thực), nhưng không lấy. |
| Khang? | `rc_days` bác lời `veg_saturday` (nói dối). Dòng thời gian `rc_t_time`: 11:00–11:20 chỉ mình hắn ở bếp. `rc_note` nằm sát tấm thảm, viết trên phiếu giao rau → người kéo thảm mang giấy giao rau. Mật mã dẫn tới `rc_book`; người tới lấy thùng làm rơi `rc_card` = Khang, Công ty Quách Phát. Động cơ: Quách Phát muốn nhà hàng (bác Tư nói ở `tu_talk`). |
| Chi tiết “sáng giá” cho trẻ | Khang **quay lại tìm cái bút** (thật ra tìm tờ giấy); cái thùng xanh nằm sẵn trong hẻm từ chương 1; đọc bản đồ phải đặt mình vào hướng đi (Phong rẽ nhầm). |

Khang **bị chỉ mặt bằng chứng nhưng chạy thoát**; Vụ 7 mới bị bắt (không nói ai thuê). Không ai chết, không máu, không dao súng; bác Tư gãy chân, đã bó bột, sáu tuần sẽ lành.

## 15. Danh sách thử thách (31 + 3 câu hỏi nhanh của bài học)

| # | id | loại | ở đâu |
|---|---|---|---|
| 1 | `rc_q_cast` | mcq nghe | intro |
| 2 | `rc_o_tell` | order | `tu_talk` |
| 3 | `rc_q_book` | mcq | `tu_talk` |
| 4 | `rc_f_older` | fill | `tu_talk` |
| 5 | `rc_f_quieter` | fill | `lan_talk` |
| 6 | `rc_w_crowded` | write | `long_talk` |
| 7 | `rc_f_opposite` | fill | `oanh_talk` |
| 8 | `rc_q_famous` | mcq nghe | `oanh_talk` |
| 9 | `rc_q_map1` | mcq tranh | `map_look` |
| 10 | `rc_o_time` | order | `bao_talk` |
| 11 | `rc_o_cap` | order | `veg_talk` |
| 12 | `rc_r_days` | read (2 câu) | `days_look` |
| 13 | `rc_q_oldjob` | mcq nghe | `lock_look` |
| 14 | `rc_q_loose` | mcq | `bulb_look` |
| 15 | `rc_w_bulb` | write | `bulb_look` |
| 16 | `rc_q_rug` | mcq | `rug_look` |
| 17 | `rc_q_phong1` | mcq | hết chương 1 |
| 18 | `rc_q_accident` | mcq | hết chương 1 |
| 19 | `rc_r_oanh` | read (2 câu) | `oanh_book` |
| 20 | `rc_c_veg` | contra | `bao_veg` |
| 21 | `rc_t_time` | timeline | `bao_veg` |
| 22 | `rc_o_bright` | order | `bulb_fix` |
| 23 | `rc_q_noteback` | mcq tranh | `note_look` |
| 24 | `rc_q_door` | mcq tranh | `map_follow` |
| 25 | `rc_q_place` | mcq tranh | `map_follow` |
| 26 | `rc_w_dir` | write | `map_follow` |
| 27 | `rc_q_shorter` | mcq tranh | `map_follow` |
| 28 | `rc_q_card` | mcq tranh | `card_look` |
| 29 | `rc_w_works` | write | `card_look` |
| 30 | `rc_who` | accuse | hết chương 2 |
| 31 | `rc_q_why` | mcq | hết chương 2 |

Không có câu mcq nào hỏi “Ai đã/Ai đang …” với đáp án đúng; việc chỉ ra thủ phạm chỉ nằm ở `rc_who`.

---

## 16. Tuyến truyện của mùa

**`C.crane`** = `{ n: 3, word: 'OLD' }`

**`C.notes`:**
- `{ id: 'rc_crane3', thread: 'cranes', text: 'Con hạc thứ ba: chữ OLD (cũ), nằm trên bậc thứ ba của cầu thang kho nhà hàng Bếp nhà Tư. Giấy trắng, chữ in hoa mực xanh, như hai con trước. Lúc ấy đang giờ ăn trưa: bác Long ngồi ăn ở bàn giữa phòng; Vy (lớp 6B) ăn trưa với bố, một người đàn ông mặc vest xám, ở bàn cạnh cửa sổ. SAVE · THE · OLD… Cứu những gì cũ?' }`
- `{ id: 'rc_khang', thread: 'quach', text: 'Danh thiếp rơi ở hẻm sau hiệu sách: QUACH PHAT COMPANY · Khang · Assistant. Khang giả làm người giao rau (mũ lưỡi trai đen, áo khoác tối màu), lấy cuốn sổ công thức và bày bẫy ở cầu thang để bác Tư ngã. Hắn chạy thoát. Quách Phát cũng muốn mua nhà hàng của bác Tư, và bác đã từ chối.' }`
- `{ id: 'rc_bakery', thread: 'bakery', text: 'Lan nói tiệm bánh dạo này vắng khách hơn trước. Bác Tư cũng nhận lời hỏi mua của Quách Phát và nói không. Vì sao những cửa hàng cũ không chịu bán lại cứ gặp chuyện xui?' }`
- `{ id: 'rc_long', thread: 'long', text: 'Bác Long nhìn ổ khoá kho là biết ngay: mở bằng một sợi dây thép nhỏ. Bác nói bác từng thấy mánh này “hồi còn làm việc cũ”. Việc cũ của bác Long là gì? Bác chỉ cười: “Chuyện dài lắm.”' }`
- `{ id: 'rc_phong', thread: 'phong', text: 'Vụ cầu thang tối: Phong vẫn đoán vội (anh Bảo, rồi cô Oanh) và đọc bản đồ rẽ nhầm. Nhưng Phong chạy nhanh nhất, đuổi theo kẻ áo khoác tối và nhặt được tấm danh thiếp. “Bọn mình là một đội ăn ý!”' }`

Ghi chú cho Vụ 8: vụ này **không nói ai vắng mặt** (bảng §4 của `00-chung.md` để trống cột “vắng”). Chị Thu Hà, anh Tuấn, Nam không xuất hiện trong vụ và không ai nhắc tới họ; nhà hàng đông khách giờ trưa. Người đàn ông mặc vest xám dùng chung hình với ông Quách nhưng không bao giờ được gọi tên.

**`C.links`** = `[['quach', 'long']]` (bác Long là người đầu tiên nhận ra mánh của người làm thuê cho Quách Phát).

**`C.news`:**
- `no: 3`, `by: 'Thu Ha'`, `picture: 'rc_book'`
- headline: `The Dark Stairs and the Red Book` / headlineVi: `Cầu thang tối và cuốn sổ đỏ`
- lines:
  - `['Mr. Tu is the chef of Tu’s Kitchen in Bach Dang Street.', 'Bác Tư là đầu bếp của nhà hàng Bếp nhà Tư trên phố Bạch Đằng.']`
  - `['One Saturday, his stairs are dark and his old recipe book is not in the storeroom.', 'Một ngày thứ Bảy, cầu thang nhà bác tối om, còn cuốn sổ công thức cũ thì không còn trong kho.']`
  - `['A young detective follows a secret note on the street map.', 'Một thám tử nhí đi theo mảnh giấy bí mật trên bản đồ phố.']`
  - `['The book is in a green box behind the bookshop!', 'Cuốn sổ nằm trong một cái thùng xanh sau hiệu sách!']`
  - `['A man in a black cap runs away. The police want to talk to him.', 'Một người đội mũ đen bỏ chạy. Công an muốn nói chuyện với anh ta.']`
- next: `Số sau: Triển lãm “Kỳ quan thiên nhiên Việt Nam” mở cửa ở bảo tàng thành phố. Học sinh lớp 6A và 6B sắp đi tham quan!`

---

## 17. Từ cần thêm vào `C.dict` (ngoài `TT.dict`)

Danh sách tham khảo (bài kiểm tra “every English word … has a meaning” sẽ báo nếu thiếu): `cast, mouth, worry, kids, noodle, noodles, rice, soup, famous, favourite, switch, foot, moves, boom, doctor, clinic, football, weeks, real, problem, grandmother, company, buy, sixty, years, cool, mean, bread, sad, lunch, eleven, twelve, twenty, past (half past / twenty past), quarter, counter, tea, notebook, little, green, cook, newer, taste, hear, young, man, psst, neighbourhood, map, star, corner, dark, belt, second, learn, excuse, pen, busy, play, cap, black, delivery, deliveries, list, anything, lines, thin, trick, job, story, broken, loose, turns, edge, top, step, whoosh, purpose, brighter, bright, paper, note, directions, back, page, field, crane, third, white, word, blue, box, catch, proof, lie, watches, empty, pays, faster, huff, drops, card, business, assistant, works, police, careful, nosy, legs, team, right, ginger, fish, sauce, leaves, price, bill, flower, shop, toy, pharmacy, bank, supermarket, lane, shorter, towards, across, almost, money, wait, sits, older, bigger, heavier, hotter, better, hotels, folds, boats, frogs, stars, secret, think, way, oops, run, runs, thief, under, behind, bag, along`.

## 18. Ghi chú cho người dựng

- Câu của bác Long trong đề bài là “I see it before, in my old job.” Câu này sai ngữ pháp và lẽ ra phải dùng thì quá khứ, nên đổi thành **“I know this trick. I know it from my old job.”** (tiếng Việt: “Bác từng thấy nó hồi còn làm việc cũ”). Không nói bác từng là công an.
- Phong có hai thing (`rc_phong` ở phòng ăn với `!flag:khang_ran`, `rc_phong2` ở hẻm với `flag:khang_ran`).
- `rc_khang` chỉ có ở chương 1 (`when: ['ch=1']`). Ở chương 2 Khang chỉ xuất hiện qua lời dẫn trong `greenbox_look`.
- `rc_paper` và `rc_crane` có `when: ['beat:bulb_fix']`; `rc_crane` có thêm `'!clue:rc_crane'`: bạn cất con hạc vào sổ tay thì nó biến khỏi bậc cầu thang.
- Nếu engine không cho đặt `idle` theo chương thì dùng câu idle chung, như đã ghi ở trên.
- Không cần sửa engine.

## 19. Những chỗ đã sửa khi dựng (code và kịch bản khớp nhau)

- **Số thử thách:** kịch bản cũ có 33 thử thách, nhưng engine tính cả 3 câu hỏi nhanh của 3 bài học → 36, quá mức tối đa 34. Đã bỏ `rc_q_never` (câu đùa “I never play football”, lời thoại vẫn giữ) và `rc_q_old` (nghĩa chữ OLD, đã có trong bài hạc giấy và lời Lan). Còn 31 + 3 = 34, tối đa 340 sao; mốc danh hiệu giữ 0/170/240/290.
- **Lời khai có giờ bằng số:** `bao_nine` viết “9:00”, `long_tu` viết “from 11:00 to 11:20” để sổ tay xếp được vào dòng thời gian. Thêm lời khai `tu_time` (bác Tư, sau `bao_veg`): `The vegetable man comes at 10:45. At 11:20 I pay him and he goes out of the back door. At 11:30 I go down the stairs.` / `Người giao rau tới lúc 10 giờ 45. 11 giờ 20 bác trả tiền, anh ta đi ra cửa sau. 11 giờ 30 bác xuống cầu thang.`
- **Tên tài liệu:** `rc_days` có tiêu đề `DELIVERIES — Tu’s Kitchen` (chữ in hoa TU’S không được nhận là tên riêng).
- **Đồ đạc mới thay đồ chung:** bàn ăn `recipe_dtable` (khăn kẻ đỏ, bát bún, lọ ớt), quầy `recipe_counter` (hộp tiền, ấm trà, chén, ống đũa) thay `table`/`counter` (hình có màn hình, sách); `recipe_pantry`, `recipe_flatrug`. `recipe_crate` rộng hơn 1.25 ô thì vẽ thành chồng thùng rỗng (hẻm sau), nhỏ hơn thì là thùng rau đầy.
- **Bản đồ phố `rc_map`** vẽ to (470×352) nhờ một thẻ `<style>` nằm trong chính hình SVG, chỉ có hiệu lực khi bản đồ đang hiện. Engine hiện chỉ cho hình thử thách 200×150, quá nhỏ để đọc tên phố.
- **Lời kết** nói rõ: Khang giấu sổ trong thùng xanh, định đúng 2 giờ (lúc hẻm vắng) quay lại lấy; trong lúc chờ hắn lẻn về bếp “tìm cái bút”, thật ra là tìm tờ giấy chỉ đường bị rơi.
- Mảnh giấy `rc_note` trên hình: sáu dòng chỉ đường đọc được hết, góc giấy lật lên chỉ chiếm góc dưới bên phải.

## 20. Những chỗ đã sửa sau khi soát lại (người soát độc lập)

- **Mâu thuẫn tên Khang:** Khang tự giới thiệu “I’m Khang” ngay từ chương 1, nên câu cũ ở hẻm sau “The vegetable man’s name is Khang!” (như thể giờ mới biết tên) là sai. Đổi thành `Khang! So the man in the black cap is Khang, the vegetable man!` / `Khang! Vậy kẻ đội mũ đen chính là Khang, anh giao rau!`: tấm thiếp nối kẻ tới lấy thùng xanh với anh giao rau giả.
- **Lời anh Bảo tự mâu thuẫn:** anh nói 9 giờ anh dọn kho, rồi lại nói “I’m in the dining room all morning”. Đổi thành `No! From eleven, I’m in the dining room all the time! Ask Mr. Long.` (khớp với lời khai của bác Long, người tới lúc 11 giờ).
- **Vị trí tiệm bánh:** lời dẫn nói nhà hàng “cách tiệm bánh nhà Lan một nhà”, nhưng bản đồ và bài học ghi `Lan’s bakery is next to Tu’s Kitchen`. Đổi lời dẫn thành “ngay cạnh tiệm bánh nhà Lan”. (Về sau đã sửa lại theo cả mùa: xem mục “Vị trí tiệm bánh, lần hai” ở cuối.)
- **`rc_q_shorter` có hai đáp án đúng:** “The way to Mrs. Oanh’s shop is shorter” cũng đúng theo nghĩa đen (quán cô Oanh ở ngay bên kia đường). Viết lại ba lựa chọn: `The way along the back lane is shorter.` ✔ / `The way along Bach Dang Street and Nguyen Du Street is shorter.` / `The way along Tran Hung Dao Street is shorter.`; thêm `along` vào `C.dict`.
- **Tiếng Anh chưa tự nhiên:** `There is a paper next to the rug` → `a note`; `The note is from this restaurant` → `We find the note in this restaurant`; `With the recipe book, you don’t have questions` → `A person with the recipe book doesn’t have these questions`; `I find the card… I help a lot` → `Look, I have the card, detective! This time I am a big help.`; `I can call the police. They want to talk to this Khang` → `I’m calling the police now. They can find this Khang.`; đáp án `rc_q_noteback` → `A delivery note from GREEN FIELD VEGETABLES.`; tin báo dòng 2 → `One Saturday, his stairs are dark and his old recipe book is not in the storeroom.`
- **Tiếng Việt:** lời khai `long_room` “Cậu Bảo và bà ngồi ở quầy ở trong phòng ăn suốt” (lủng củng) → “Cậu Bảo và bà ngồi ở quầy kia lúc nào cũng ở trong phòng ăn.”; lời giải thích sai `rc_r_oanh1` (“Bác Tư không bao giờ kể bí quyết cho ai”: truyện không nói vậy) → “Nếu bác Tư đã kể cho cô thì cô đâu còn phải hỏi…”.
- **Câu tự viết nhận thêm cách viết đúng:** `rc_w_dir` nhận `Turn left on Nguyen Du Street`; `rc_w_crowded` nhận `At 12:00 …`.
- **Gợi ý:** con hạc nằm ở phía trái bậc thứ ba (trên cầu thang), không phải “bên trái cầu thang”.
- **Vị trí tiệm bánh, lần hai (soát cả mùa):** bản đồ cũ vẽ tiệm bánh sát cạnh Bếp nhà Tư và `rc_q_map1` hỏi đúng điều đó, trái với cả mùa (nhà thám tử sát cạnh tiệm bánh bà Hạnh, rồi hiệu sách ông Thanh, rồi quán trà cô Kim). Vẽ lại `rc_map` (và tấm bản đồ nhỏ trên tường `recipe_wallmap`): dãy nhà cũ bên trái phố Trần Hưng Đạo, Bếp nhà Tư ở góc phố bên kia. `rc_q_map1` đổi đáp án thành `It is next to my house.`, Lan giới thiệu tiệm bánh và ngôi nhà nhỏ màu vàng ngay trước câu hỏi; lời dẫn mở đầu, ví dụ bài học và câu `Our back lane` → `The back lane` sửa theo. Mật mã chỉ đường giữ nguyên, mỗi câu hỏi chỉ đường vẫn đúng một đáp án.
- **Con hạc biến mất khi đã cất vào sổ tay:** `rc_crane` có thêm `'!clue:rc_crane'`.
