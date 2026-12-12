# Chuyện nhỏ: Cuốn sổ cũ của bác Long (`oldbook`)

**Mr. Long’s Old Notebook** · Unit 5 Natural wonders of Viet Nam (ôn ngữ pháp) · nơi: `police` (Đồn công an phường) · mở sau `stone` · order 5.5 · `side: true`, `size: 'mini'`, khoảng 5 phút · tiền tố `ob_`.
Ngữ pháp: hiện tại đơn, there is / there are, danh từ đếm được / không đếm được (some, many, much, How much…?), must / mustn’t. Không có thì quá khứ: chuyện ngày xưa kể bằng lời dẫn tiếng Việt.
Không có phim mở đầu, không có thủ phạm, không có bước kết luận.

## 0. Bản “Tự điều tra” (rev 1, Bản 1.1)

Chuyện này được viết lại theo cách chơi mới, cùng lúc với Vụ 5 (`docs/cach-choi-tu-dieu-tra.md`). Trong `data.js`: `tuDieuTra: true, rev: 1`. Người lớn có mặt là bác Long, nên nút gợi ý vẫn là “🔍 Hỏi bác Long”.

**Những gì đã đổi so với bản Mùa 1:**
- Chương có **câu hỏi**: *What is on Mr. Long’s old page? Who is the young man in the black cap?* / “Trang sổ cũ của bác Long kể chuyện gì? Gã thanh niên đội mũ đen là ai?”. Mục tiêu vẫn là điều kiện kết thúc chương; mức 0 vẫn hiện như danh sách việc.
- Bỏ câu chỉ đường: bác Nga không còn bảo “anh cho thám tử xem cuốn sổ đi”; bác Long không còn hỏi “cháu xếp lại giúp bác được không?” (lời dẫn chỉ kể năm mảnh giấy rơi xuống bàn trà) và không còn nói “hồ sơ ở trong cái tủ màu xám” (bác chỉ nói công an cũng có một tập hồ sơ về vụ này).
- Bỏ lời dẫn gợi trước câu hỏi “mẹo này giống vụ nào?” (“Hình như bạn đã gặp chuyện này ở đâu rồi…”).
- **Đưa ra…:** ngăn tủ của những vụ chưa giải được **có khoá**, bác Nga giữ chìa. Con đưa **trang sổ về tiệm xe đạp** cho bác Nga: bác nhớ ra vụ ấy, mở ngăn tủ lấy tập hồ sơ (thay cho nhịp `ob_file` cũ ở cái tủ). Bấm vào tủ chỉ thấy ngăn dưới cùng đang khoá.
- **Câu hỏi suy luận** (`deduce: true`) không lời dẫn: `ob_same` (mẹo này giống vụ nào?) và câu mới **`ob_who`: “Ai có thể là gã thanh niên trong tấm ảnh cũ?”** (✔ Khang, người giả làm người giao rau ở nhà hàng · ✘ bác Ba, người giao rau thật · ✘ ông Tâm, chủ tiệm bị mất xe). Chuyện này không có ai để buộc tội, nên “Ai…?” là một câu hỏi suy nghĩ chứ không phải bước kết luận.
- Gợi ý ba bậc (`hints2`) cho từng mục tiêu; gợi ý cũ của mục 4 viết lại cho cách chơi mới (mức 0 vẫn chơi được).
- **Câu chào cho người đã gặp bác Nga ở VT01** (`docs/mua-2.md` mục 4): nếu hồ sơ người chơi có bản lưu của vụ `vt01` mang cờ `vt01_met_nga`, game chép cờ ấy sang bản lưu của chuyện này khi mở (`C.carry = { vt01_met_nga: 'vt01' }`, `TT.state.carry`). Khi có cờ, bác Long không giới thiệu bác Nga và bác Nga không nói “Rất vui được gặp cháu”; thay vào đó bác Nga nói **một câu**: *Hello again, detective! Long, this young detective helps me with my cases. Very good!* — Lại gặp cháu rồi, thám tử! Anh Long, thám tử nhỏ này vẫn giúp em giải các vụ trong tủ đấy. Giỏi lắm! Không có cờ thì câu ấy không hiện. Cách viết: một dòng `say` hoặc `nar` có thêm `{ when: [...] }` ở cuối chỉ hiện khi điều kiện đúng (`TT.state.stepOn`); dòng bị bỏ qua vẫn giữ chỗ trong danh sách, nên bản lưu giữa chừng không lệch lời.

**Những chỗ con tự nối hai chứng cứ mà không ai nói trước** (chuyện ngắn không có thủ phạm: ba lần):
1. Trang sổ (dây thép mỏng, mũ lưỡi trai đen) với vụ cầu thang tối ở nhà hàng → cùng một mẹo (`ob_same`).
2. Trang sổ về vụ còn bỏ ngỏ với người giữ hồ sơ của đồn → con chọn đưa trang sổ cho bác Nga (Đưa ra…).
3. Tấm ảnh trong hồ sơ với kẻ đội mũ đen chạy thoát ở nhà hàng → Khang? (`ob_who`).

**Khoá đáp án cho máy chơi thử** (`TT.state.answerKey`): Đưa ra `ob_page` → `ob_thoa` (bác Nga). Không có bước kết luận. `npm run e2e:mua1` chơi chuyện này ở mức 1 và cả mức 0; `npm run e2e` (mục 11) kiểm tra câu chào có và không có cờ.

## Ý chính
Sau vụ viên đá ở bảo tàng (bác Long kể mình từng là công an), bác Long đưa thám tử tới đồn công an phường gặp **bác Nga**, đồng nghiệp cũ (hai bác làm chung một phòng mười năm). Bác Long mở **cuốn sổ ghi chép các vụ án cũ**, viết bằng tiếng Anh đơn giản: vụ tiệm gạo (kẻ trộm là con chuột to), vụ chợ cá (kẻ trộm là con mèo của bà Ba). Một trang cũ rách thành năm mảnh: một đêm ở tiệm xe đạp của ông Tâm, **một thanh niên đội mũ lưỡi trai đen mở ổ khoá bằng một sợi dây thép mỏng** rồi chạy mất, không ai biết tên. Đúng mẹo mở khoá kho nhà hàng ở Vụ 4! Hồ sơ cũ chỉ có một tấm ảnh tối, không rõ mặt. Cuối chuyện, bác Long dặn: *“You must be careful. You mustn’t go alone.”*
Tuyến truyện: ghi chú `long` + ghi chú `quach` (có phải cùng một người với Khang?), sợi chỉ đỏ `long – quach`. Không có hạc, không có báo.

## Phòng (1)
`ob_station` — Phòng làm việc của đồn công an phường. Sàn `oldbook_terrazzo` (đá mài xám, lốm đốm), tường `oldbook_emblem` (xanh nhạt, chân tường xanh đậm, huy hiệu đỏ sao vàng, biển đỏ “CÔNG AN PHƯỜNG”, đồng hồ tròn): hai kiểu do chuyện này tự đăng ký trong `art.js`. Không có cửa đi ra.
- Tường trên, từ trái sang phải: cửa sổ · biển CÔNG AN PHƯỜNG · huy hiệu (ngay trên bàn bác Nga) · đồng hồ · bảng tin (bên phải).
- Góc trên bên trái: quầy tiếp dân có máy tính.
- Phía trên, giữa: **bàn làm việc của bác Nga** `oldbook_desk` (chồng hồ sơ, điện thoại, biển tên, cốc trà); bác Nga đứng ngay trước bàn.
- Ngay bên phải bàn, sát tường: **tủ hồ sơ bằng sắt màu xám** `oldbook_files` (ngăn dưới cùng: các vụ chưa giải được, có khoá; bác Nga giữ chìa).
- Phía dưới bên phải: **bàn trà thấp** `oldbook_table` (ấm trà, năm chén con, cuốn sổ mở, năm mảnh giấy), một ghế đẩu bên trái bàn; bác Long đứng bên phải bàn. Tường phải: một giá sách.
- Phía dưới bên trái: ghế dài cho người đến làm việc; hai chậu cây ở góc trên phải và góc dưới trái.

## Nhân vật
- `long` — Mr. Long, bác bảo vệ trường, ngày trước là công an.
- `nga` — Mrs. Nga (mới, chỉ có trong chuyện này; hình tạm khai trong `data.js`): công an phường, quân phục xanh rêu (cầu vai, ve áo đỏ, túi ngực, thắt lưng; vẽ thêm trong `art.js`), đội mũ kê-pi viền đỏ có huy hiệu vàng, tóc búi thấp sau gáy. Hay cười, chê cà phê bác Long pha.

## Manh mối (3)
- `ob_book` — cuốn sổ cũ bìa nâu của bác Long (ảnh bìa trên bản đồ).
- `ob_page` — trang sổ về vụ tiệm xe đạp: thanh niên đội mũ lưỡi trai đen mở ổ khoá bằng sợi dây thép mỏng; không ai biết tên.
- `ob_photo` — tấm ảnh cũ trong hồ sơ: tiệm xe đạp ban đêm, thanh niên đội mũ đen, không rõ mặt, tay cầm sợi dây thép.

## Từ vựng chính (7)
police station, police officer, notebook, lock, wire, careful, alone.
Bài ôn: `ob_must` — Ôn nhanh: must / mustn’t (nhắc thêm much / many); câu hỏi nhanh `ob_q_must`.

## Kịch bản

### Mở đầu
- (dẫn) Chiều Chủ nhật, mấy hôm sau vụ viên đá ở bảo tàng. Bác Long rủ bạn đi cùng tới đồn công an phường. Bác bảo: “Bác muốn cháu gặp một người bạn cũ.”
- Bác Long: *This is the police station. I know every room here!* — Đây là đồn công an. Bác thuộc từng căn phòng ở đây! → từ **police station**
- (dẫn) Cạnh cái bàn chất đầy hồ sơ là một bác công an đội mũ, tóc búi gọn gàng. Vừa thấy bác Long, bác ấy bật dậy, cười tươi rói.
- Bác Nga: *Long! Is that you? Come in, come in!* — Anh Long! Anh đấy à? Vào đi, vào đi!

### Việc 1 — Bác Nga (`ob_hello`)
- (khi chưa gặp bác Nga ở VT01) Bác Long: *Detective, this is Mrs. Nga. She is a police officer. We are old friends.* — Thám tử, đây là bác Nga. Bác ấy là công an. Hai bác là bạn cũ.
- → **police officer**
- (khi chưa gặp bác Nga ở VT01) Bác Nga: *Nice to meet you, detective! Long talks about you a lot.* — Rất vui được gặp cháu, thám tử! Anh Long kể về cháu suốt.
- (chỉ khi đã gặp bác Nga ở VT01, cờ `vt01_met_nga`) Bác Nga: *Hello again, detective! Long, this young detective helps me with my cases. Very good!* — Lại gặp cháu rồi, thám tử! Anh Long, thám tử nhỏ này vẫn giúp em giải các vụ trong tủ đấy. Giỏi lắm!
- (dẫn) Ngày trước hai bác làm chung một phòng mười năm. Sáng nào bác Long cũng pha một ấm cà phê thật đặc, đặc đến mức cả phòng không ai buồn ngủ nổi.
- Bác Nga: *Long, do you drink much coffee now?* — Anh Long, giờ anh còn uống nhiều cà phê không?
- Bác Long: *No, not much. I drink a lot of tea now. Tea is good for old police officers!* — Không, không nhiều đâu. Giờ anh uống nhiều trà. Trà tốt cho mấy ông công an già!
- **[1] fill `ob_much`** — *How ___ tea do you drink every day, Mr. Long?* (much / many / a) → **much** (trà không đếm được; How many đi với thứ đếm được như cups).
- Bác Long: *Five cups! Small cups…* — Năm chén! Chén nhỏ thôi…
- Bác Nga: *Five cups is a lot, Long!* — Năm chén là nhiều đấy, anh Long!
- (nói lại) Bác Nga: *Long is a good police officer. But his coffee is terrible!* — Anh Long là công an giỏi. Nhưng cà phê anh ấy pha thì dở tệ!

### Việc 2 — Bác Long và cuốn sổ (`ob_book`, sau việc 1)
- (dẫn) Bác Long đứng cạnh bàn trà, rút từ túi áo ra một cuốn sổ nhỏ bìa nâu, mép giấy ngả vàng.
- Bác Long: *This is my old notebook. I always write short notes about my cases.* — Đây là cuốn sổ cũ của bác. Bác luôn ghi chép ngắn về các vụ án của mình. → **notebook**
- Bác Long: *And I write them in English. I love English, like you!* — Mà bác viết bằng tiếng Anh đấy. Bác mê tiếng Anh, giống cháu! → manh mối **ob_book**
- Bác Long: *Read this page, detective.* — Cháu đọc trang này đi, thám tử.
- **[2] read `ob_read`** — trang sổ `ob_page1` (MR. LONG’S NOTEBOOK):
  *CASE 12: THE RICE SHOP / There is some rice on the floor. / There are many small footprints in the rice. / The thief is not a man. It is a big rat! / CASE 13: THE FISH MARKET / Mrs. Ba’s bag is not on her table. / How much money is in the bag? Not much: only 20,000 dong. / There is some fish in the bag, too. / The thief is Mrs. Ba’s cat. It loves fish! / REMEMBER: We must listen to people. We mustn’t shout.*
  - `ob_read1` *What is on the floor of the rice shop?* ✔ some rice · ✘ some fish (cá là ở chợ cá) · ✘ many cats (sổ không nhắc tới mèo ở tiệm gạo).
  - `ob_read2` *Who is the thief at the fish market?* ✔ Mrs. Ba’s cat · ✘ a big rat (đó là tiệm gạo) · ✘ a young man.
  - `ob_read3` *How much money is in the bag?* ✔ Not much: only 20,000 dong. · ✘ A lot of money. · ✘ Many small footprints. (How much money hỏi về tiền).
- Thám tử: *A rat and a cat? Your cases are funny, Mr. Long!* — Một con chuột với một con mèo ạ? Các vụ án của bác vui thật đấy, bác Long!
- Bác Long: *Not all of them. Some cases are not funny…* — Không phải vụ nào cũng thế đâu. Có những vụ chẳng vui chút nào…
- (dẫn) Một tờ giấy cũ tuột khỏi sổ, giòn quá, rách thành năm mảnh, rơi xuống bàn trà.
- Bác Long: *Oh no! My old page!* — Ôi không! Trang sổ cũ của bác!
- (nói lại) Bác Long: *My notebook is old, but my eyes are good!* — Sổ của bác thì cũ, nhưng mắt bác vẫn tinh lắm!

### Việc 3 — Bàn trà (`ob_order`, sau khi có `ob_book`)
- (dẫn) Năm mảnh giấy, mảnh nào cũng có một giờ và một dòng chữ: một đêm ở tiệm xe đạp của ông Tâm.
- **[3] timeline `ob_time`** — 20:00 *Mr. Tam locks his bike shop and goes home.* · 23:00 *A young man in a black cap is in front of the shop.* · 23:10 *He opens the lock with a thin wire.* · 23:15 *He takes two bikes and runs away.* · 6:00 *In the morning, Mr. Tam finds the door open. Two bikes are not there.* → manh mối **ob_page**
- Bác Long: *Thank you, detective. This case is not funny. Nobody knows the young man’s name.* — Cảm ơn cháu, thám tử. Vụ này thì chẳng vui chút nào. Không ai biết tên gã thanh niên ấy. → **lock, wire**
- **[4] mcq `ob_wire`** — *He opens the lock with a thin wire.* ✔ Hắn mở ổ khoá bằng một sợi dây thép mỏng · ✘ Hắn khoá cửa… (opens = mở) · ✘ Hắn mở cửa bằng chìa khoá (a thin wire = sợi dây thép mỏng).
- **[5] mcq suy luận `ob_same`** — Mẹo này giống vụ nào? ✔ Vụ cầu thang tối: cửa kho của nhà hàng · ✘ Vụ viên đá (đá bị tráo, không mở khoá bằng dây thép) · ✘ Vụ chiếc vòng (Mướp làm vòng rơi vào lọ hoa).
- Thám tử: *Mr. Long! The storeroom of the restaurant! It is the same trick!* — Bác Long! Cái kho của nhà hàng! Cùng một mẹo!
- Bác Long: *Yes. A thin wire and a black cap. I remember this young man.* — Đúng thế. Một sợi dây thép mỏng và một cái mũ lưỡi trai đen. Bác vẫn nhớ gã thanh niên này.
- Bác Long: *The police have an old file about this case, too.* — Công an cũng có một tập hồ sơ cũ về vụ này.

### Việc 4 — Đưa trang sổ cho bác Nga (Đưa ra… `ob_page` → `ob_thoa`, khi đã có `ob_page`)
- Thám tử: *Mrs. Nga, look at this old page. A young man opens a lock with a thin wire.* — Bác Nga ơi, bác xem trang sổ cũ này. Một thanh niên mở ổ khoá bằng một sợi dây thép mỏng.
- Bác Nga: *The bike shop! I remember this case. There is an old file. Wait a minute…* — Vụ tiệm xe đạp! Bác nhớ vụ này. Có một tập hồ sơ cũ. Chờ bác một lát…
- (dẫn) Bác Nga lấy chìa khoá mở ngăn dưới cùng của cái tủ sắt màu xám, lôi ra một tập giấy cũ phủ bụi.
- Bác Nga: *Here it is: the bike shop case. But there isn’t much information in it.* — Đây rồi: vụ tiệm xe đạp. Nhưng trong này không có nhiều thông tin lắm.
- **[6] fill `ob_info`** — *There isn’t ___ information about the young man.* (much / many / a) → **much** (information không đếm được).
- Bác Nga: *There is no name and no address. There is only one photo.* — Không có tên, không có địa chỉ. Chỉ có đúng một tấm ảnh. → manh mối **ob_photo**
- (dẫn) Ảnh đen trắng, tối, nhoè; thanh niên đội mũ đen kéo sụp, tay cầm sợi dây thép mỏng.
- Thám tử: *I can’t see his face. But I can see his black cap and the wire.* — Cháu không nhìn rõ mặt hắn. Nhưng cháu thấy cái mũ lưỡi trai đen và sợi dây thép.
- **[7] write `ob_w_wire`** — “Người thanh niên mở ổ khoá bằng một sợi dây thép mỏng.” → *The young man opens the lock with a thin wire.* (nhận: The/A young man, có thể thêm “in a black cap”; opens/picks; the lock / a lock / the door lock / the shop lock / the shop’s lock / the lock of the shop; thin/small/little/metal hoặc bỏ; đảo “With a thin wire, …”. Không nhận “opens the door” vì đề nói ổ khoá, không nhận thiếu “a”, không nhận động từ sai dạng.)
- Bác Nga: *Long, is it the same man?* — Anh Long, có phải cùng một người không?
- **[8] mcq suy luận `ob_who`** — Ai có thể là gã thanh niên trong tấm ảnh cũ? ✔ Khang, người giả làm người giao rau ở nhà hàng · ✘ Bác Ba, người giao rau thật của nhà hàng (giao thứ Hai và thứ Năm) · ✘ Ông Tâm, chủ tiệm xe đạp (người bị mất xe).
- Bác Long: *Maybe, Nga. Maybe.* — Có thể lắm, Nga ạ. Có thể lắm.
- Thẻ khác đưa cho bác Nga: *Sorry, I don’t know.* (câu nhún vai chung).

### Kết chương (khi xong 4 việc)
- (dẫn) Trời đã về chiều. Bác Long cất cuốn sổ vào túi áo, giọng nghiêm hơn mọi ngày.
- Bác Long: *Detective, listen to me. This young man is not a rat or a cat.* — Thám tử, nghe bác này. Gã thanh niên này không phải con chuột hay con mèo đâu.
- Bác Long: *You must be careful. You mustn’t go alone.* — Cháu phải cẩn thận. Cháu không được đi một mình. → **careful, alone**
- Bài ôn `ob_must` + **[9] câu hỏi nhanh `ob_q_must`**: biển KHÔNG ĐƯỢC chạy → ✔ *You mustn’t run here.* · ✘ *You must run here.* · ✘ *You mustn’t to run here.*
- **[10] mcq nghe `ob_mean`** — nghe *You must be careful. You mustn’t go alone.* → ✔ Cháu phải cẩn thận và không được đi một mình · ✘ Cháu không cần cẩn thận, cứ đi một mình · ✘ Cháu phải đi một mình cho nhanh.
- Bác Nga: *Long is right. Call us, detective. The police station is always open.* — Anh Long nói đúng đấy. Có chuyện gì cứ gọi cho các bác nhé, thám tử. Đồn công an lúc nào cũng mở cửa.
- **[11] order `ob_careful`** — “Mình phải cẩn thận với người đàn ông đội mũ lưỡi trai đen.” → *I must be careful with the man in the black cap.*
- Thám tử: *OK, Mr. Long. I promise.* — Vâng, bác Long. Cháu hứa ạ.
- Bác Long: *Good. Remember, detective: you must be careful. You mustn’t go alone.* — Tốt lắm. Nhớ nhé, thám tử: cháu phải cẩn thận. Cháu không được đi một mình.
- (dẫn) Trên đường về, bác Long đi chậm hơn mọi ngày, tay cứ đặt lên túi áo có cuốn sổ. Bạn ghim lên Bảng điều tra: sợi dây thép mỏng, mũ lưỡi trai đen, và cái tên trên tấm danh thiếp rơi ở nhà hàng: Khang. Có phải cùng một người không nhỉ?

## Mục tiêu (mỗi mục hai gợi ý)
1. Chào bác Nga, bạn cũ của bác Long — bấm bác Nga (đội mũ xanh rêu, đứng trước bàn làm việc phía trên, giữa phòng).
2. Xem cuốn sổ cũ của bác Long — bấm bác Long (bên phải bàn trà, phía dưới bên phải).
3. Xếp lại trang sổ cũ bị rách — bấm bàn trà (ngay bên trái bác Long).
4. Đưa trang sổ cho bác Nga xem, rồi xem tập hồ sơ cũ về vụ tiệm xe đạp — đứng cạnh bác Nga, bấm “📤 Đưa ra…” (phím F), chọn trang sổ.

Từ mức 1 các mục này ẩn; nút “Hỏi bác Long” có hai bậc cho mỗi mục (`where`, `reveal`).

## Bảng điều tra
- `ob_long` (tuyến `long`): bác Long đưa em tới gặp bác Nga, cho xem sổ ghi chép thời làm công an, dặn “You must be careful. You mustn’t go alone.”
- `ob_wire` (tuyến `quach`): vụ cũ chưa giải ở tiệm xe đạp, đúng mẹo mở khoá kho nhà hàng; người đội mũ đen chạy thoát ở nhà hàng là Khang (danh thiếp Quách Phát). Cùng một người?
- Sợi chỉ đỏ: `long – quach`.

Danh hiệu: Người nghe chuyện (0) · Trợ lý của bác Long (60) · Thám tử được bác Long tin cậy (85) — tối đa 110 sao (11 thử thách).
