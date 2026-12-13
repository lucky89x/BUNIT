# Chuyện nhỏ — Mướp đi lạc ra hồ (`lostcat`)

**Muop at the Lake / Mướp đi lạc ra hồ** · Unit 6 *Our Tết holiday* · nơi: `lakepark` (Công viên bờ hồ Bạch Đằng) · mở sau `tet` · order 6.5
· `side: true`, `size: 'mini'`, khoảng 5 phút · tiền tố `lc_` · bìa: `lc_prints`. Không có phim mở đầu, không có bước kết luận thủ phạm
(không ai làm gì sai: chỉ là mèo đi lạc).

Ngữ pháp: hiện tại đơn, hiện tại tiếp diễn, *there is / there are*, *can*, **should / shouldn’t** (lời khuyên), **some / any**.
**Không** thì quá khứ (không dùng cả chữ *lost*), không *so / because*. Phong tục Tết: chúc *Happy New Year*, màu đỏ may mắn,
ngày Tết nên nói lời hay ý đẹp, hoa đào, cây quất, đèn lồng.

## 1. Nơi chốn

Một phòng ngoài trời: `lc_park` *Bach Dang lake park / Công viên bờ hồ Bạch Đằng*, sáng mùng 5 Tết. Không có cửa.
- Sàn `lostcat_grass` (cỏ xanh, cánh đào hồng rơi, hoa vàng nhỏ), xung quanh `lostcat_lake` (mặt hồ phía trên có bờ kè đá, cờ đỏ,
  dây đèn lồng; hai bên là cây đào nở hoa; phía dưới hàng rào thấp, vỉa hè gạch đỏ, lòng đường). Cả hai kiểu do chuyện này tự đăng ký.
- Đồ vật: cây đào (góc trên trái), mấy chậu cá của cô Sáu (trên trái, `lostcat_basins`), cây cầu gỗ đỏ ở mép hồ (`lostcat_bridge`, bấm được),
  chùm bóng bay của chú Vui (bên phải cầu), góc trên phải là phần mặt hồ lấn vào công viên (`lostcat_water`) có bờ kè và lan can thấp
  (`lostcat_shore`, không đi xuống nước được), chiếc thuyền gỗ nhỏ buộc ở bờ (`lostcat_boat`), ghế đá dưới chỗ thuyền; lối đi lát sỏi
  chạy ngang giữa công viên; dưới cùng: cây quất trong chậu, bồn hoa cúc, cây đào thứ hai.

## 2. Người

| Ai | Mã | Đứng ở đâu | Trông thế nào | Vai |
|---|---|---|---|---|
| Lan | `lan` | góc dưới trái, trên lối đi nhỏ | tóc đuôi ngựa | chủ của Mướp, đợi ở đó |
| Mrs. Sau (cô Sáu) | `cosau` (mới) | cạnh mấy chậu cá, trên trái | áo xanh, tạp dề, búi tóc | cô bán cá |
| Mr. Vui (chú Vui) | `chuvui` (mới) | cạnh chùm bóng bay, bên phải cầu | mũ đỏ, áo vàng, ria mép | chú bán bóng bay |
| Grandma Lien (bà Liên) | `balien` (mới) | giữa lối đi | tóc bạc, áo hồng | bà tập thể dục |
| Vy | `vy` | bên phải chiếc thuyền (chỉ hiện sau khi hỏi bà Liên; đi mất sau khi gặp) | tóc dài | cho Mướp ăn cá |
| Muop (Mướp) | `muop` | ngồi trong thuyền (sau khi hỏi bà Liên), rồi chạy về cạnh Lan | mèo cam | |

## 3. Lời thoại và thử thách

### Mở đầu (`C.intro`)
- *(dẫn)* Sáng mùng 5 Tết. Công viên bờ hồ Bạch Đằng vẫn rực rỡ cờ hoa, cây đào nở hồng, người đi chơi Tết đông vui. Bạn đang đi dạo thì nghe ai gọi mình thật to.
- Lan: *Detective! Detective! Help me, please!* — Thám tử ơi! Thám tử ơi! Giúp tớ với!
- Thám tử: *Happy New Year, Lan! What’s wrong?* — Chúc mừng năm mới, Lan! Có chuyện gì thế?
- Lan: *Muop isn’t at home. I can’t find him!* — Mướp không có ở nhà. Tớ tìm mãi không thấy!
- *(dẫn)* Lan kể: sáng nay cả nhà mở toang cửa sau đón khách đến chúc Tết, thế là Mướp chuồn đi lúc nào không ai biết. Mấy hôm nay tiệm bánh vắng khách, Lan đã buồn, giờ lại thêm chuyện này.
- Lan: *He often comes to the lake. He loves the fish here!* — Mướp hay ra hồ lắm. Nó mê cá ở đây! → từ **lake**, **fish**
- Lan: *Grandma says: “You shouldn’t cry. You should look for him at the lake.”* — Bà tớ bảo: “Cháu không nên khóc. Cháu nên ra hồ tìm nó.”
- Bài học **should** (should / shouldn’t · some / any) + câu hỏi nhanh `lc_q_should`: “Cậu không nên khóc.” → *You shouldn’t cry.*
  (sai: *You should cry.* — should là NÊN; *You shouldn’t to cry.* — sau shouldn’t không có to.)
- **Thử thách** (nghe, `lc_what`): *You shouldn’t cry. You should look for him at the lake.* Bà khuyên Lan gì? → *Đừng khóc nữa, ra hồ tìm Mướp đi.*
  (sai: “Cứ khóc đi, ở nhà chờ” — shouldn’t cry là không nên khóc; “Ra hồ câu cá cho Mướp” — look for him là đi tìm nó.)
- Thám tử: *Don’t worry, Lan. Let’s look for Muop together!* — Đừng lo, Lan. Mình cùng tìm Mướp nào!
- Lan: *Thank you! I should wait here. Maybe Muop can see me!* — Cảm ơn cậu! Tớ nên đợi ở đây. Biết đâu Mướp nhìn thấy tớ!
- *(dẫn)* Hỏi những người trong công viên xem có ai thấy một chú mèo màu cam không. Bấm vào một người để nói chuyện.

### 1. Cô bán cá (`lc_sau`)
- Thám tử: *Happy New Year! Excuse me. Is there an orange cat here?* — Chúc mừng năm mới cô ạ! Cho cháu hỏi, ở đây có con mèo màu cam nào không ạ?
- Cô Sáu: *Happy New Year! A cat? Hmm… Cats always come to my fish!* — Chúc mừng năm mới! Mèo à? Ừm… Mèo lúc nào cũng mò tới chỗ cá của cô!
- *(dẫn)* Bạn nhìn quanh mấy chậu cá. Biết đâu Mướp lại tha mất miếng cá nào? Bạn hỏi cô Sáu xem có miếng cá nào rơi xuống đất không. Cô lắc đầu.
- **Thử thách** (điền, `lc_f_any`): *No, there isn’t ___ fish on the ground.* → **any** (any / some / many). Câu phủ định dùng any; some cho câu khẳng định; many đi với danh từ đếm được số nhiều và *are*.
- Cô Sáu: *Right, no fish. But look! There are some small footprints here.* — Đúng thế, chẳng có tí cá nào. Nhưng nhìn này! Ở đây có mấy dấu chân nhỏ. → từ **footprint**, manh mối **lc_prints**
- Cô Sáu: *They go to the bridge. You should ask Mr. Vui. He sells balloons near the bridge.* — Chúng đi về phía cây cầu. Cháu nên hỏi chú Vui. Chú ấy bán bóng bay gần cây cầu. → từ **bridge**
- **Thử thách** (chọn, có hình manh mối, `lc_m_prints`): câu đúng về dấu chân → *They go to the bridge.*
  (sai: *They go to Lan.* — Lan ở góc dưới; *They are a dog’s footprints.* — manh mối nói dấu chân mèo.)
- Lúc khác: *Fresh fish! Fresh fish for Tet!* — Cá tươi đây! Cá tươi ăn Tết đây!

### 2. Chú bán bóng bay (`lc_vui`)
- Chú Vui: *Happy New Year! A red balloon for you? Red is lucky at Tet!* — Chúc mừng năm mới! Lấy một quả bóng bay đỏ nhé? Ngày Tết, màu đỏ là màu may mắn đấy! → từ **balloon**
- Thám tử: *Thank you, but we are looking for a cat. He is orange and white.* — Cháu cảm ơn, nhưng bọn cháu đang tìm một con mèo. Nó màu cam và trắng.
- Chú Vui: *An orange cat? Hmm… Cats like quiet places. You should look under the bridge.* — Mèo màu cam à? Hừm… Mèo thích chỗ yên tĩnh. Cháu nên tìm dưới gầm cầu.
- **Thử thách** (xếp câu, `lc_o_bridge`): “Cháu nên tìm dưới gầm cầu.” → *You should look under the bridge.*
- Chú Vui: *But you shouldn’t run near the lake. The ground is wet!* — Nhưng cháu không nên chạy gần hồ. Đất ướt lắm!
- **Thử thách** (chọn, `lc_m_run`): *You shouldn’t run near the lake.* → *Không nên chạy gần hồ.* (sai: “Nên chạy thật nhanh ra hồ”; “Không nên đứng gần cây cầu”.)
- Lúc khác: *Balloons! Red balloons, yellow balloons!* — Bóng bay đây! Bóng bay đỏ, bóng bay vàng đây!

### 3. Dưới gầm cầu (`lc_bridge`, bấm vào cây cầu đỏ)
- *(dẫn)* Bạn đi chầm chậm tới chân cây cầu gỗ sơn đỏ, cúi xuống nhìn vào gầm cầu. Không có Mướp! Chỉ có mấy sợi lông màu cam mắc trên cọc gỗ… và một mùi tanh tanh.
- Thám tử: *Muop isn’t here. But there is some orange fur… and a fish smell!* — Mướp không có ở đây. Nhưng có ít lông màu cam… và mùi cá! → từ **smell**, manh mối **lc_fur**
- **Thử thách** (điền, `lc_f_some`): *There is ___ orange fur under the bridge.* → **some** (some / any / many). Câu khẳng định dùng some; fur không đếm được nên không dùng many.
- *(dẫn)* Bạn hít hít. Mùi cá bay tới từ phía bên phải, chỗ mặt hồ lấn vào công viên. Trên lối đi giữa công viên có một bà cụ đang tập thể dục.
- Lúc khác (bấm vào cầu, kể cả trước khi được chú Vui mách): *(dẫn)* Cây cầu gỗ nhỏ sơn đỏ, bắc từ bờ ra mặt hồ. Gió hồ thổi mát rượi. (Không nhắc tới lông mèo, để không lộ manh mối trước.)

### 4. Bà tập thể dục (`lc_lien`)
- Bà Liên: *One, two, three, four! Good morning, child!* — Một, hai, ba, bốn! Chào cháu!
- *(dẫn)* Sốt ruột quá, bạn khum tay gọi thật to:
- Thám tử: *MUOP! MUOP! WHERE ARE YOU?* — MƯỚP ƠI! MƯỚP ƠI! MÀY Ở ĐÂU?
- Bà Liên: *Shh! You shouldn’t shout, child. Cats are shy!* — Suỵt! Cháu không nên hét to thế. Mèo nhút nhát lắm!
- Bà Liên: *And at Tet, we should say nice words. One, two, three, four…* — Mà ngày Tết thì nên nói lời hay ý đẹp. Một, hai, ba, bốn…
- Thám tử: *Sorry! Is there an orange cat near here?* — Cháu xin lỗi ạ! Gần đây có con mèo màu cam nào không ạ?
- Bà Liên: *Yes, there is. There is a girl next to the little boat. She has some fish… and an orange cat is eating it!* — Có đấy. Có một bạn gái đứng cạnh chiếc thuyền nhỏ. Bạn ấy có ít cá… và một con mèo màu cam đang ăn! → từ **boat**
- **Thử thách** (nghe, `lc_m_lien`): *There is a girl next to the little boat. She has some fish.* → *Một bạn gái có ít cá.*
  (sai: “Một bạn trai đang câu cá”; “Cô bán cá với mấy chậu cá”.)
- Bà Liên: *You should go slowly and talk quietly. OK?* — Cháu nên đi chầm chậm, nói khe khẽ thôi. Nhớ chưa?
- Lúc khác: *You should do exercise every morning, child!* — Sáng nào cũng nên tập thể dục, cháu ạ!
- Từ lúc này Mướp hiện ra, ngồi trong thuyền (bấm vào: *(dẫn)* Mướp đang mải chén cá, chẳng thèm nhìn bạn. — *Meow!*), và Vy đứng bên phải thuyền.

### 5. Ở chỗ chiếc thuyền nhỏ (`lc_meet`, bấm vào Vy)
- *(dẫn)* Bạn rón rén lại gần. Trong chiếc thuyền nhỏ buộc ở bờ hồ, Mướp đang ngồi chén cá ngon lành! Đứng cạnh thuyền là một bạn gái tóc dài, tay cầm túi cá nhỏ: Vy lớp 6B.
- Thám tử: *Hi, Vy! That’s Muop, Lan’s cat!* — Chào Vy! Đó là Mướp, mèo của Lan đấy!
- Vy: *Oh! Um… He is very hungry. I have some fish for him.* — Ơ! Ừm… Nó đói lắm. Tớ có ít cá cho nó.
- Thám tử: *Thank you, Vy. You are very kind!* — Cảm ơn Vy nhé. Cậu tốt bụng quá!
- Vy: *Um… I… I should go now. Bye!* — Ừm… tớ… tớ phải đi đây. Chào cậu!
- *(dẫn)* Vy đỏ bừng mặt, cúi đầu đi thật nhanh rồi mất hút giữa dòng người đi chơi Tết. Trên bãi cỏ, chỗ Vy vừa đứng, có một vật gì đó trăng trắng.

### 6. Vật màu trắng trên cỏ (`lc_crane_find`)
- *(dẫn)* Bạn nhặt lên: một con hạc giấy trắng, gấp rất khéo. Bạn lật đi lật lại hai cánh hạc… không có chữ nào cả!
- Thám tử: *A white paper crane! But there aren’t any words on it.* — Một con hạc giấy trắng! Nhưng trên đó chẳng có chữ nào. → manh mối **lc_crane**
- **Thử thách** (chọn, `lc_m_crane`): con hạc này khác những con trước ở điểm nào? → *Trên cánh chưa có chữ nào.*
  (sai: “Nó màu đỏ” — vẫn là hạc trắng; “Trên cánh có chữ SAVE” — đó là con hạc đầu tiên ở nhà Lan.)
- *(dẫn)* Đúng lúc đó, Mướp ăn xong miếng cá cuối cùng, liếm mép, nhảy phốc lên bờ rồi chạy một mạch về phía Lan.
- Thám tử: *Hey, Muop! Wait for me!* — Ê, Mướp! Đợi tớ với!

### 7. Về với Lan (`lc_home`)
- *(dẫn)* Mướp chạy một mạch tới chỗ Lan, dụi đầu vào chân Lan kêu meo meo. Lan ôm chầm lấy nó, vừa cười vừa mếu.
- Lan: *Muop! You bad cat! I love you!* — Mướp! Con mèo hư này! Tớ thương mày lắm!
- Mướp: *Meow!* — Meo!
- Lan: *Thank you, detective! You are a great detective!* — Cảm ơn thám tử! Cậu đúng là thám tử giỏi!
- *(dẫn)* Lan hỏi bạn tìm thấy Mướp ở đâu. Bạn kể chuyện chiếc thuyền nhỏ ở bờ hồ, và cả chuyện bạn gái lớp 6B mang cá cho Mướp.
- Thám tử: *Muop loves the little boat. And Vy from class 6B gives him some fish!* — Mướp khoái cái thuyền nhỏ lắm. Mà Vy lớp 6B còn cho nó ăn cá nữa cơ!
- Lan: *Vy? She is very shy. She often folds paper at break time.* — Vy á? Bạn ấy nhút nhát lắm. Giờ ra chơi bạn ấy hay ngồi gấp giấy. (Lan học 6A, Vy học 6B: không chung lớp.)
- Lan: *Muop shouldn’t go out alone again! What should I do, detective?* — Mướp không nên đi lang thang một mình nữa! Tớ nên làm gì đây, thám tử?
- **Thử thách** (tự viết, `lc_w_door`): “Cậu nên đóng cửa sau.” → *You should close the back door.*
  (nhận cả: có/không gọi tên Lan, thêm *always*, *every day*, *at home*, *shut*, *your back door*, *backdoor*; không nhận *the door*, *should to*, *should closes*.)
- Lan: *Yes! I should close it every day. And Muop shouldn’t eat Vy’s fish!* — Đúng rồi! Ngày nào tớ cũng nên đóng cửa. Còn Mướp thì không nên ăn cá của Vy nữa!
- Mướp: *Meow! Meow!* — Meo! Meo!
- *(dẫn)* Mướp kêu hai tiếng, nghe như đang cãi lại. Cả hai bạn phá lên cười.

### Kết chương
- *(dẫn)* Chú Vui đi ngang qua, buộc một quả bóng bay đỏ vào cổ tay Lan.
- Chú Vui: *A red balloon for Lan and Muop. Happy New Year!* — Một quả bóng bay đỏ cho Lan và Mướp. Chúc mừng năm mới!
- *(dẫn)* Lan bế Mướp về nhà, cười tươi như hoa đào. Còn bạn vẫn cầm con hạc giấy trắng trên tay. Con hạc nào trước đây cũng có một chữ màu xanh. Sao con này lại chưa có chữ? Và Vy có liên quan gì tới những con hạc giấy không nhỉ? Hãy xem Bảng điều tra ở nhà bạn.

## 4. Việc cần làm (một chương, 7 việc, mỗi việc hai gợi ý; gợi ý thứ hai chỉ đúng chỗ bấm)
1. Hỏi cô bán cá xem có thấy mèo không — cô Sáu áo xanh đeo tạp dề, cạnh mấy chậu cá ở góc trên bên trái.
2. Hỏi chú bán bóng bay — chú Vui mũ đỏ, áo vàng, cạnh chùm bóng bay, bên phải cây cầu đỏ.
3. Tìm dưới gầm cây cầu đỏ — cây cầu ở mép hồ phía trên, giữa mấy chậu cá và chùm bóng bay.
4. Hỏi bà đang tập thể dục — bà Liên áo hồng, tóc bạc, trên lối đi giữa công viên.
5. Tới chỗ chiếc thuyền nhỏ, nói chuyện với người ở đó — bạn gái tóc dài bên phải chiếc thuyền, góc trên bên phải.
6. Xem vật màu trắng trên bãi cỏ — ngay dưới chiếc thuyền, chỗ Vy vừa đứng.
7. Quay về với Lan — góc dưới bên trái, trên lối đi nhỏ, cạnh Mướp.

## 5. Manh mối, từ, bài học
- Manh mối: `lc_prints` (những dấu chân nhỏ, ướt, từ chậu cá đi về phía cây cầu; bìa của chuyện), `lc_fur` (lông cam và mùi cá dưới gầm cầu),
  `lc_crane` (con hạc giấy trắng chưa viết chữ).
- Từ chính (7): lake, fish, footprint, bridge, balloon, smell, boat. Bài học (1): should / shouldn’t · some / any.
- Thử thách (10): `lc_what` (nghe), `lc_q_should` (câu hỏi nhanh), `lc_f_any` (điền), `lc_m_prints` (chọn, có hình), `lc_o_bridge` (xếp câu),
  `lc_m_run` (chọn), `lc_f_some` (điền), `lc_m_lien` (nghe), `lc_m_crane` (chọn), `lc_w_door` (tự viết). Danh hiệu cao nhất ở 95 sao: “Bạn thân của mèo Mướp”.

## 6. Tuyến truyện
- Không có chữ hạc mới (`C.crane` để trống): con hạc của chuyện này chưa viết chữ. Không ra báo (báo chỉ ra sau các vụ lớn).
- Ghi chú trên Bảng điều tra, tuyến `cranes` (`lc_crane`): “Chuyện nhỏ ở hồ Bạch Đằng, mùng 5 Tết: Vy lớp 6B cho Mướp ăn cá cạnh chiếc thuyền nhỏ.
  Vừa thấy thám tử, Vy đỏ mặt rồi vội vàng bỏ đi… để lại một con hạc trắng chưa viết chữ. Hạc giấy trắng, giống hệt những con hạc kia. Chỉ là chưa có chữ. Vy định viết gì?”
  (hạt giống cho Vụ 8: Vy có mặt ở nơi có hạc giấy; giấy trắng giống các con hạc khác.)
