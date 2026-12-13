# Chuyện nhỏ: Lời chê bịa đặt (`review`)

**The Bad Review** · Unit 5 Natural wonders of Viet Nam (phần ngữ pháp) · nơi: `bakery` (tiệm bánh nhà Lan, phố Bạch Đằng) · mở sau `stone` · order 5.5 · `side: true`, `size: 'mini'`, khoảng 5 phút · tiền tố `rv_`.
Ngữ pháp: hiện tại đơn, hiện tại tiếp diễn, there is / there are, danh từ đếm được / không đếm được (a, many, much, a lot of, How many), must / mustn’t, never. Không có thì quá khứ.
Không có phim mở đầu. Có bước kết luận (`accuse`) ở cuối, kiểu mới: một người và 2 thẻ khác loại.

## 0. Bản “Tự điều tra” (rev 1, Bản 1.1)

Chuyện này được viết lại theo cách chơi mới, cùng lúc với Vụ 5 (`docs/cach-choi-tu-dieu-tra.md`). Trong `data.js`: `tuDieuTra: true, rev: 1`. Người lớn có mặt là bà Hạnh, nên nút gợi ý là **“🔍 Hỏi bà Hạnh”** (`hintBy: 'hanh'`, `hintName: 'bà Hạnh'`); câu buột miệng miễn phí của lưới an toàn vẫn do Lan nói.

**Những gì đã đổi so với bản Mùa 1:**
- Chương có **câu hỏi**: *Who writes the yellow card? Is the review true?* / “Ai đã viết tấm thiệp vàng? Lời chê trên đó có đúng không?”. Mục tiêu vẫn là điều kiện kết thúc chương; mức 0 vẫn hiện như danh sách việc.
- Bỏ câu chỉ đường: Lan không còn kể tên ba người cần hỏi; bà Hạnh không còn bảo “nội quy ở trên tường, cháu đọc đi”; cô Kim không còn “cháu nhìn anh kia xem”, chỉ kể điều cô thấy (lời khai `kim_bench`).
- Bỏ câu nói hộ kết luận: “Ông Tâm khó tính thật… Bạn ghi lời ông vào sổ tay”, thám tử reo “người viết chẳng biết gì về tiệm”, Lan nói “Họ biết rõ tiệm tớ” và “Trong sổ không có anh ấy”, “Trên trang nháp có đúng những lời chê…”, lời dẫn bảo mở sổ tay xem lại các manh mối trước khi kết luận.
- Lời tả manh mối chỉ kể điều mắt thấy: sổ khách quen chỉ còn ba dòng của sổ (không còn “họ biết tiệm rất rõ”, “không có anh đội mũ đen”); cuốn sổ của anh Sang không còn “giống hệt tấm thiệp trên bảng”: con tự so.
- **Dấu vết có từ đầu thì tìm được từ đầu:** sổ khách quen nằm trên quầy từ đầu; bảng nội quy và bàn ghế của khách mở ngay khi đã đọc tấm thiệp (không còn chờ nói chuyện với bà Hạnh).
- **Lời khai vào sổ tay:** `tam_monday` (ông Tâm: thứ Hai tiệm đóng cửa), `kim_bench` (cô Kim: anh thanh niên ngày nào cũng ngồi ghế dài viết vào sổ), `sang_never` (anh Sang: chẳng bao giờ vào tiệm).
- **Đưa ra…:** khi anh Sang đã nói “chẳng bao giờ vào tiệm”, con đưa **tấm thiệp vàng** cho anh: anh đỏ mặt, ôm chặt cuốn sổ, Mướp nhảy lên, thiệp rơi ra (thay cho nhịp `rv_sang_note` cũ, vốn chờ đủ mọi manh mối). Thẻ khác đưa cho anh thì anh chỉ đuổi đi.
- **Câu hỏi suy luận** (`deduce: true`) không lời dẫn: `rv_lie` (đặt tấm thiệp cạnh bảng nội quy, câu hỏi không còn trích dòng “thứ Hai”), `rv_q_dog` (mới: còn câu nào trên thiệp trái với nội quy?), `rv_note_q`.
- **Kết luận kiểu mới** `rv_who`: anh Sang + 🔧 cuốn sổ của anh (`rv_note`) + ⏰ bảng nội quy (`rv_sign`) hoặc sổ khách quen (`rv_book`). Tấm thiệp vàng là thẻ “weak” (đúng nhưng không chỉ ra ai viết). Nội quy và sổ khách quen cùng loại ⏰, nên thiếu cuốn sổ của anh Sang thì chưa đủ. `excludes`: sổ khách quen loại ông Tâm và cô Kim. Chọn sai: ông Tâm → *Look at the book of regular customers.*; cô Kim → *When does Mrs. Kim buy her cakes?*
- Gợi ý ba bậc (`hints2`) cho từng mục tiêu; hai gợi ý cũ viết lại cho đúng cách chơi mới (mức 0 vẫn chơi được).
- Hai dấu vết đánh lừa người đọc vội: mấy tờ **khăn giấy màu vàng** trên bàn trà của cô Kim (`C.propText.review_teatable`); ông Tâm ngày nào cũng chê “nóng quá!” và Lan thì thầm nghi ông.

**Những chỗ con tự nối hai chứng cứ mà không ai nói trước** (yêu cầu: ít nhất 5):
1. Tấm thiệp (sáng thứ Hai nào cũng mua bánh) với bảng nội quy (thứ Hai đóng cửa) → thiệp bịa (`rv_lie`).
2. Tấm thiệp (con chó to cạnh chỗ bánh mì) với nội quy (không được mang thú cưng vào) (`rv_q_dog`).
3. Lời anh Sang “chẳng bao giờ vào tiệm” với góc giấy vàng thò ra khỏi sổ của anh → con chọn đưa tấm thiệp cho anh (Đưa ra…).
4. Anh Sang nói “đang vẽ các cửa hàng cũ” với trang sổ không có bức vẽ nào, chỉ có danh sách cửa hàng (`rv_note_q`).
5. Kết luận: cuốn sổ của anh Sang với nội quy hoặc sổ khách quen (người viết không biết tiệm; ông Tâm, cô Kim sáng nào cũng đến) (`rv_who`).
6. (Không chấm điểm) Tấm thiệp kể bụi và ruồi với bàn ghế sạch bóng (`rv_w_flies`); lời ông Tâm “thứ Hai tiệm đóng cửa” với tấm thiệp.

**Khoá đáp án cho máy chơi thử** (`TT.state.answerKey`): Đưa ra `rv_card` → `rv_sang` (khi đã có lời khai `sang_never`). Kết luận `rv_who`: `sang` + `rv_note`, `rv_sign`. `npm run e2e:mua1` chơi chuyện này ở mức 1 và cả mức 0.

## Ý chính
Chiều thứ Ba, trên tấm bảng nhận xét trước cửa tiệm bánh có một tấm thiệp vàng chê bai: bánh cũ, nhiều bụi, nhiều ruồi, có cả chó cạnh chỗ bánh mì, và người viết “sáng thứ Hai nào cũng mua mười cái bánh ở đây”. Lan buồn, bà Hạnh buồn. Thám tử tìm người viết.
**Mẹo:** người viết chưa bao giờ vào tiệm nên viết sai những điều ai vào tiệm cũng biết: **thứ Hai tiệm đóng cửa**, và **thú cưng không được vào tiệm** (kể cả Mướp). Ông Tâm (khách khó tính) và cô Kim (quán trà bên cạnh) ngày nào cũng đến tiệm (sổ khách quen) nên biết rõ. Chỉ anh Sang (đội mũ đen, ngồi ghế dài, “không bao giờ vào tiệm”) là không biết. Con đưa tấm thiệp vàng cho anh Sang; anh ôm chặt cuốn sổ, Mướp nhảy lên cuốn sổ: rơi ra những tấm thiệp vàng giống hệt, và một trang nháp có danh sách các cửa hàng cũ, “100,000 VND for one bad review”.
**Tuyến truyện:** anh Sang được một người đàn ông luôn đội mũ bảo hiểm to trả tiền để chê các cửa hàng cũ trên phố Bạch Đằng (không nêu tên ai). Ghi chú “Ai muốn tiệm bánh mất khách?” nối tuyến `bakery` với `quach`.

## Phòng (2)
- `rv_street` — Vỉa hè trước tiệm bánh (ngoài trời). Sàn `review_pavement` (gạch lát vỉa hè đỏ - xám), xung quanh `review_street` (mặt tiền tiệm bánh có mái hiên sọc đỏ trắng và biển “HANH’S BAKERY” ở bên trái, một hiệu sách nhỏ “BOOKS” ở giữa, quán trà “KIM’S TEA” (có đồng hồ cũ trên tường) ở bên phải, đúng như ảnh của chị Thu Hà trong chuyện `headline`: hiệu sách ở giữa tiệm bánh và tiệm trà; hai bên là tường nhà hàng xóm; phía dưới là lòng đường). Hai kiểu do chuyện này tự đăng ký.
  - Tường trên: cửa vào tiệm ở ô x 6; **bảng nhận xét** `review_board` bên phải cửa (x 9.4).
  - Lan đứng bên phải bảng. Trước quán trà: bàn trà thấp, ghế nhựa `review_teatable` (x 15); ông Tâm đứng bên trái bàn trà, cô Kim đứng trước cửa quán trà (bên phải).
  - Dưới: ghế dài (x 13.6, y 7); anh Sang đứng bên trái ghế dài; mèo Mướp nằm ngủ bên phải ghế dài; hai cây to ở hai góc dưới.
- `rv_shop` — Trong tiệm bánh. Sàn `review_tiles` (gạch hoa vuông kem - nâu), tường `review_wall` (tường kem, viền bông lúa, bảng giá phấn). Hai kiểu do chuyện này tự đăng ký. Cửa ở tường dưới (x 10) ra vỉa hè.
  - Tường trên bên trái: kệ bánh mì `review_breadshelf`; giữa: tủ kính bánh ngọt `review_cakecase`, bà Hạnh đứng bên phải tủ kính.
  - Tường trên bên phải: **bảng nội quy** `review_rules`; bên dưới: **quầy thu ngân** `review_till` có cuốn sổ khách quen.
  - Giữa bên trái: **bàn ghế của khách** `review_cafetable`; bên phải dưới: một bàn nữa; chậu cây.

## Nhân vật
- `lan` — Lan. `hanh` — Grandma Hanh. `muop` — mèo Mướp (chỉ kêu “Meow!”).
- `ongtam` — Mr. Tam, ông khách quen khó tính, sáng nào cũng mua hai ổ bánh mì và chê “nóng quá!”. (nghi phạm)
- `cokim` — Mrs. Kim, chủ quán trà gần tiệm bánh (giữa hai nhà là hiệu sách), sáng nào cũng mua 30 cái bánh. (nghi phạm)
- `sang` — Sang, thanh niên đội mũ lưỡi trai đen, áo xanh, ngồi ghế dài cả ngày, “không bao giờ vào tiệm”. (nghi phạm, người viết)

## Manh mối (4)
- `rv_card` — tấm thiệp vàng trên bảng (ảnh bìa): lời chê bịa, không ký tên.
- `rv_sign` — bảng nội quy: mở thứ Ba–Chủ nhật 6 a.m.–6 p.m., **thứ Hai đóng cửa**; phải rửa tay; **không được mang thú cưng vào**; không được sờ vào bánh.
- `rv_book` — sổ khách quen: ông Tâm 2 ổ bánh mì mỗi sáng; cô Kim 30 cái bánh mỗi sáng; cô Mai 1 bánh to thứ Bảy. (Không có anh đội mũ đen: con tự nhận ra, lời tả không nói.)
- `rv_note` — cuốn sổ của anh Sang: mấy tấm thiệp vàng; trang nháp “bread: old / dust / flies / a big dog!”; danh sách “BACH DANG STREET: 1. the bakery ✓ 2. the tea shop 3. the bookshop · 100,000 VND for one bad review”.

## Từ vựng chính (8)
review, customer, dust, fly (flies), closed, pet, rule, clean.
Bài ôn: `rv_count` — Ôn Unit 5: many / much và must / mustn’t (câu hỏi nhanh `rv_q_must`).

Lời khai (`C.statements`): `tam_monday`, `kim_bench`, `sang_never`.

## Kịch bản (12 thử thách)

### Mở đầu (vỉa hè)
- (dẫn) Chiều thứ Ba, tan học. Bạn đi ngang tiệm bánh nhà Lan trên phố Bạch Đằng. Lan đứng trước cửa tiệm, mặt buồn thiu, tay chỉ vào tấm bảng nhận xét treo cạnh cửa.
- Lan: *Detective! Look at our board. There is a new review on it.* — Thám tử! Cậu nhìn tấm bảng của tiệm tớ này. Trên đó có một lời nhận xét mới. → **review**
- Lan: *Our customers write nice things here. But this review is very bad, and it is not true!* — Khách của tiệm hay viết những lời khen ở đây. Nhưng lời nhận xét này tệ lắm, mà lại chẳng đúng sự thật! → **customer**
- Lan: *Grandma is very sad. Please help us, detective!* — Bà tớ buồn lắm. Giúp nhà tớ với, thám tử!

### Bảng nhận xét (`rv_card_look`)
- (dẫn) Tấm bảng kín những tấm thiệp khen của khách. Ở giữa có một tấm thiệp vàng, chữ to, ghim chéo.
- **[1] read `rv_read`** (tài liệu `rv_review`: *DON’T BUY BREAD HERE! / I buy ten cakes here every Monday morning. / The cakes are cold and the bread is old. / There is a lot of dust on the tables. / There are many flies in the shop. / There is a big dog next to the bread! / Don’t eat here! / — A customer*)
  - *What does the review say about the bread?* ✔ It is old. · ✘ It is hot and soft. (lời khen của khách khác) · ✘ It is very cheap. (thiệp không nói giá)
  - *Where does the writer see the big dog?* ✔ next to the bread · ✘ under the table · ✘ in the street
  - *What is on the tables, the review says?* ✔ a lot of dust · ✘ a big dog · ✘ many cakes
- Thám tử: *A lot of dust, many flies, and a big dog! Hmm…* — Rất nhiều bụi, rất nhiều ruồi, lại còn một con chó to! Hừm… → **dust, fly** → manh mối **rv_card**
- Lan: *There are no dogs in our shop! And Grandma cleans it every day.* — Tiệm tớ làm gì có chó! Mà ngày nào bà tớ cũng lau dọn.
- Lan: *Who is the writer?* — Ai là người viết nhỉ?

### Ông Tâm (`rv_tam_talk`, sau khi đọc thiệp)
- (dẫn) Ông Tâm ngồi bên bàn trà của cô Kim, tay cầm ổ bánh mì, mặt cau có như mọi ngày.
- Ông Tâm: *Hmph! This bread is too hot. I must wait five minutes!* — Hừ! Bánh mì này nóng quá. Tôi phải đợi năm phút!
- (dẫn) Lan thì thầm: ông Tâm khó tính nhất phố, ngày nào cũng chê. Có khi nào là ông ấy?
- Thám tử: *Do you come to the bakery every morning, Mr. Tam?* — Ông có đến tiệm bánh mỗi sáng không ạ?
- Ông Tâm: *Yes, I do. I buy two loaves of bread every morning. Too hot, always too hot!* — Có. Sáng nào tôi cũng mua hai ổ bánh mì. Nóng quá, lúc nào cũng nóng quá!
- Ông Tâm: *But on Mondays I am sad. The bakery is closed. No bread for me!* — Nhưng thứ Hai nào tôi cũng buồn. Tiệm bánh đóng cửa. Chẳng có bánh cho tôi! → **closed** → lời khai **tam_monday**
- **[2] mcq nghe `rv_monday`** — nghe *On Mondays I am sad. The bakery is closed.* Vì sao thứ Hai ông buồn? ✔ Vì thứ Hai tiệm bánh đóng cửa · ✘ Vì thứ Hai bánh mì nguội · ✘ Vì thứ Hai ông phải đi làm.

### Cô Kim (`rv_kim_talk`, sau khi đọc thiệp)
- Cô Kim: *Hello, detective! I am Kim. My tea shop is near the bakery, next to the bookshop.* — Chào cháu, thám tử! Cô là Kim. Quán trà của cô ở gần tiệm bánh, ngay cạnh hiệu sách.
- (dẫn) Lan khẽ nói: quán trà của cô Kim cũng có bán bánh. Liệu cô có muốn khách của tiệm bánh sang quán mình không?
- Cô Kim: *My customers love tea with Grandma Hanh’s cakes. I buy a lot of cakes from her.* — Khách của cô thích uống trà với bánh của bà Hạnh lắm. Cô mua rất nhiều bánh của bà.
- **[3] fill `rv_how_many`** — *How ___ cakes do you buy for your customers every morning?* (many / much / a) → **many** (cakes đếm được; How much cho bread, tea, dust; “a” không đứng sau How).
- Cô Kim: *Thirty cakes, every morning! I never buy cakes from other shops.* — Ba mươi cái, sáng nào cũng vậy! Cô không bao giờ mua bánh ở tiệm khác.
- Cô Kim: *That young man sits on the bench every day. He looks at the shops and writes in a notebook.* — Anh thanh niên ấy ngày nào cũng ngồi ở ghế dài, nhìn các cửa hàng rồi viết vào một cuốn sổ. → lời khai **kim_bench**

### Anh đội mũ đen (`rv_sang_talk`, sau khi đọc thiệp)
- Anh mũ đen: *What? I am busy. I am drawing the old shops.* — Gì thế? Anh đang bận. Anh đang vẽ mấy cửa hàng cũ.
- Thám tử: *What is your name?* — Anh tên là gì ạ?
- Anh: *I am Sang. I am a student.* — Anh là Sang. Anh là sinh viên.
- **[4] order `rv_ask_sang`** — “Anh có mua bánh mì ở tiệm này không?” → *Do you buy bread at this bakery?*
- Sang: *No. I never go into that bakery. I don’t like bread.* — Không. Anh chẳng bao giờ vào tiệm đó. Anh không thích bánh mì. → lời khai **sang_never**
- (dẫn) Anh Sang vội gập cuốn sổ lại, kẹp chặt dưới tay. Trong sổ thò ra một góc giấy màu vàng…

### Trong tiệm: bà Hạnh (`rv_hanh_talk`, sau khi đọc thiệp)
- Bà: *Oh, detective! Dust and flies in my shop? Never! I clean the tables every hour.* — Ôi, thám tử! Bụi với ruồi trong tiệm của bà á? Không bao giờ! Cứ mỗi tiếng bà lại lau bàn một lần. → **clean**
- Bà: *And pets mustn’t come into my shop. No dogs, no cats. Not even Muop!* — Còn thú cưng thì không được vào tiệm của bà. Chó không, mèo không. Kể cả Mướp cũng không! → **pet**
- Bài ôn `rv_count` + **[5] câu hỏi nhanh `rv_q_must`**: không được mang thú cưng vào tiệm → ✔ *You mustn’t bring pets into the shop.* · ✘ *You must bring pets…* · ✘ *You mustn’t to bring…*

### Bảng nội quy (`rv_rules_look`, sau khi đọc thiệp)
- **[6] read `rv_rules_read`** (tài liệu `rv_rules`: *HANH’S BAKERY / Open: Tuesday to Sunday, 6 a.m. – 6 p.m. / Closed on Mondays. / SHOP RULES / You must wash your hands. / You mustn’t bring pets into the shop. / You mustn’t touch the bread. Please ask us!*)
  - *When is the bakery closed?* ✔ on Mondays · ✘ on Sundays · ✘ on Saturdays
  - *What mustn’t you do in the shop?* ✔ bring pets · ✘ wash your hands (việc PHẢI làm) · ✘ buy cakes
- → manh mối **rv_sign** → **rule**
- **[7] mcq suy luận `rv_lie`** — Đặt tấm thiệp vàng cạnh bảng nội quy. Câu nào đúng? ✔ *The card is not true: the bakery is closed on Mondays.* · ✘ *The card is true: the bakery is open on Mondays.* · ✘ *The card is true: the cakes are cold on Mondays.*
- **[8] mcq suy luận `rv_q_dog`** — Còn câu nào trên tấm thiệp vàng trái với bảng nội quy? ✔ *There is a big dog next to the bread!* · ✘ *There is a lot of dust on the tables.* (nội quy không nói về bụi: phải tự nhìn bàn ghế) · ✘ *The cakes are cold and the bread is old.*

### Quầy thu ngân (`rv_book_look`, có từ đầu)
- (dẫn) Trên quầy thu ngân, cạnh cái máy tính tiền cũ, có một cuốn sổ đang mở. Trên bìa ghi: REGULAR CUSTOMERS.
- (tài liệu `rv_book`, bảng: Mr. Tam · 2 loaves of bread · every morning / Mrs. Kim (tea shop) · 30 cakes · every morning / Ms. Mai · 1 big cake · on Saturdays) → manh mối **rv_book**

### Bàn ghế của khách (`rv_table_look`, sau khi đọc thiệp)
- (dẫn) Bạn nhìn kỹ mặt bàn, gầm bàn, rồi ngó lên tủ kính. Bàn sạch bóng. Không một hạt bụi, không một con ruồi.
- **[9] write `rv_w_flies`** — “Trong tiệm không có con ruồi nào.” → *There are no flies in the shop.* (nhận: in the bakery / in this shop / here; There aren’t (any) flies…; The shop has no flies; có thể thêm “Grandma”)

### Đưa tấm thiệp vàng cho anh Sang (Đưa ra… `rv_card` → `rv_sang`, khi đã có lời khai `sang_never`)
- (dẫn) Bạn giơ tấm thiệp vàng ra trước mặt anh Sang. Mặt anh đỏ bừng. Anh ôm chặt cuốn sổ vào người.
- Sang: *That card? I don’t know it. Go away, please!* — Tấm thiệp đó á? Anh không biết. Em đi chỗ khác đi!
- (dẫn) Mèo Mướp nhảy phốc lên ghế dài, nằm ườn ngay trên cuốn sổ. Cuốn sổ tuột khỏi tay anh, mấy tấm thiệp vàng rơi lả tả.
- Sang: *Hey! Go away, cat!* — Này! Đi ra, con mèo kia! · Mướp: *Meow!* — Meo!
- (dẫn) Bạn nhặt các tấm thiệp lên. Cuốn sổ nằm mở trên vỉa hè, ở một trang viết dở.
- Sang: *My notebook! Please give it to me!* — Cuốn sổ của anh! Đưa nó cho anh đi mà!
- **[10] mcq suy luận có ảnh `rv_note_q`** — Nhìn trang sổ: ✔ *There is a list of the old shops in Bach Dang Street.* · ✘ *There is a drawing of the old shops.* (không có bức vẽ nào) · ✘ *There are many photos of cakes.*
- → manh mối **rv_note**
- Thẻ khác đưa cho anh Sang: *What is that? I am busy. Go away, please.* — Cái gì thế? Anh đang bận. Em đi chỗ khác đi.

### Kết (sau 4 việc)
- (dẫn) Mọi người tụ lại trước cửa tiệm: bà Hạnh, Lan, ông Tâm, cô Kim. Anh Sang cúi gằm mặt.
- Lan: *Detective, who is the writer of this bad review?* — Thám tử ơi, ai là người viết lời chê này?
- **[11] accuse kiểu mới `rv_who`** — người: ông Tâm, cô Kim, anh Sang (✔ Sang); thẻ: 🔧 rv_card, 🔧 rv_note, ⏰ rv_sign, ⏰ rv_book. Đúng: Sang + rv_note + (rv_sign hoặc rv_book). rv_card “weak”.
  - Chọn sai từ mức 1 (bà Hạnh nói, trừ 5 sao, chờ 1 phút): ông Tâm → *Look at the book of regular customers.* · cô Kim → *When does Mrs. Kim buy her cakes?* Mức 0 vẫn giải thích như cũ.
- Sang: *Yes… it is my card. I am sorry.* — Vâng… tấm thiệp là của anh. Anh xin lỗi.
- Sang: *A man gives me money for every bad review. He wants bad reviews of the old shops in Bach Dang Street.* — Có một người đàn ông trả tiền cho anh, cứ mỗi lời chê là một lần trả. Ông ta muốn có thật nhiều lời chê các cửa hàng cũ trên phố Bạch Đằng.
- Thám tử: *Who is he?* — Ông ta là ai?
- Sang: *I don’t know his name. He always wears a big helmet. I never see his face.* — Anh không biết tên. Ông ta lúc nào cũng đội một cái mũ bảo hiểm to. Anh chưa bao giờ thấy mặt.
- (dẫn) Bà Hạnh lặng im một lúc, rồi lấy một ổ bánh mì nóng hổi đưa cho anh Sang.
- Bà: *Here, Sang. Eat it. Then write a true review.* — Đây, Sang. Ăn đi. Rồi viết một lời nhận xét thật lòng.
- Sang: *Mmm! The bread is hot and soft. It is very good!* — Ừm! Bánh mì nóng và mềm. Ngon quá!
- **[12] write `rv_w_true`** — Giúp anh Sang viết thiệp mới: “Bánh mì nóng và mềm.” → *The bread is hot and soft.* (nhận: Bread / This bread / Grandma Hanh’s bread…, soft and hot)
- Ông Tâm: *Hmph. Too hot! You must wait five minutes!* — Hừ. Nóng quá! Cậu phải đợi năm phút chứ!
- Cô Kim: *Mr. Tam! You eat two loaves every morning!* — Ông Tâm! Sáng nào ông cũng ăn hai ổ còn gì!
- (dẫn) Cả phố cười ồ. Anh Sang gỡ tấm thiệp vàng xuống, ghim lên một tấm thiệp mới.
- Lan: *Thank you, detective! Look, Grandma is happy now.* — Cảm ơn cậu, thám tử! Nhìn kìa, bà tớ vui rồi.
- (dẫn) Nhưng người đàn ông đội mũ bảo hiểm là ai, và vì sao ông ta muốn các cửa hàng cũ trên phố Bạch Đằng mất khách? Bạn ghim chuyện này lên Bảng điều tra ở nhà.

## Bảng điều tra
- `rv_bakery` (tuyến `bakery`): lời chê bịa đặt trên bảng trước tiệm; người viết là anh Sang, được trả tiền. “Ai muốn tiệm bánh mất khách?”
- `rv_quach` (tuyến `quach`): người đàn ông đội mũ bảo hiểm trả 100.000 đồng cho mỗi lời chê về các cửa hàng cũ trên phố Bạch Đằng: tiệm bánh, quán trà, hiệu sách. Ai lại muốn cả dãy phố cũ mất khách?
- Sợi chỉ đỏ: `bakery` — `quach`. Không có hạc, không có số báo.
