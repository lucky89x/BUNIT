# Mùa 1 — Những điều chung cho mọi vụ (Vụ 3 → Vụ 8 và 5 chuyện nhỏ)

Tệp này giữ các **sự thật cố định** của Mùa 1 để các vụ viết riêng vẫn khớp với nhau. Dàn ý gốc: `docs/mua-1.md`.
Kịch bản từng vụ: `docs/kich-ban/<mã-vụ>.md`.

## 1. Danh sách vụ

| Vụ | Mã (id) | Tên tiếng Anh / tiếng Việt | Unit | order | Nơi trên bản đồ (place) | Mở sau (after) | Hạc | Tiền tố manh mối |
|---|---|---|---|---|---|---|---|---|
| 3 | `teddy` | The Girl in the Red Cap / Cô gái đội mũ đỏ | 3 | 3 | `park` (Khu vui chơi) | `bracelet` | n 2, `THE` | `td_` |
| 4 | `recipe` | The Dark Stairs / Cầu thang tối trong kho | 4 | 4 | `restaurant` (Nhà hàng) | `teddy` | n 3, `OLD` | `rc_` |
| 5 | `stone` | The Stone in the Glass Case / Viên đá trong tủ kính | 5 | 5 | `museum` (Bảo tàng) | `recipe` | n 4, `SHOPS` | `st_` |
| 6 | `tet` | Footprints in the Rice Flour / Dấu chân trong bột | 6 | 6 | `market` (Chợ) | `stone` | n 5, `ON` | `tt_` |
| 7 | `film` | The Match That Never Was / Trận bóng không có thật | 7 | 7 | `cinema` (Rạp chiếu phim) | `tet` | n 6, `BACH DANG STREET` | `fm_` |
| 8 | `meeting` | The Meeting at the Town Hall / Phiên họp ở Uỷ ban | 7 (ôn 1–7) | 8 | `townhall` (Uỷ ban nhân dân) | `film` | (không có hạc mới) | `mt_` |
| đặc biệt | `trophy` (đã có) | The Missing Trophy | 8 | 9 | `school` | — | — | — |

Chuyện nhỏ (side: true, không bắt buộc, khoảng 5 phút, có sao):

| Mã | Chuyện | Unit | Nơi | Mở sau | Tiền tố |
|---|---|---|---|---|---|
| `headline` | Chị Thu Hà nhờ dịch tiêu đề báo | 2 | `library` | `bracelet` | `hl_` |
| `riddle` | Phong đố mẹo trước cổng trường | 3 | `school` | `teddy` | `rd_` |
| `review` | Ai viết nhận xét xấu, bịa về tiệm bánh? | 5 | `bakery` | `stone` | `rv_` |
| `oldbook` | Cuốn sổ cũ của bác Long | 5 | `police` | `stone` | `ob_` |
| `lostcat` | Mướp đi lạc ra hồ | 6 | `lakepark` | `tet` | `lc_` |

Mã phòng (room id) của mỗi vụ cũng bắt đầu bằng tiền tố của vụ (ví dụ `td_gate`), trừ khi quay lại đúng một phòng của vụ cũ (khi đó dùng lại đúng mã và đúng kiểu sàn/tường của phòng đó, ví dụ phòng khách nhà Lan là `living` của vụ `bracelet`).

## 2. Ngữ pháp được dùng (Global Success 6)

Câu tiếng Anh trong vụ chỉ dùng ngữ pháp con **đã học tới Unit của vụ đó**:

| Unit | Học gì |
|---|---|
| 1 My new school | hiện tại đơn (be, have, động từ thường), trạng từ tần suất (always, usually, often, sometimes, never) |
| 2 My house | there is / there are, giới từ chỉ vị trí, sở hữu cách ’s |
| 3 My friends | hiện tại tiếp diễn (đang xảy ra, và kế hoạch sắp tới), tả ngoại hình (has long hair, is tall), tính cách (kind, clever, funny, shy, creative, confident…) |
| 4 My neighbourhood | địa điểm trong phố, chỉ đường (go along, turn left/right, it’s on your left, opposite, between), so sánh hơn (quieter, bigger, more crowded than) |
| 5 Natural wonders of Viet Nam | danh từ đếm được / không đếm được (a, some, many, much, how many / how much), must / mustn’t |
| 6 Our Tết holiday | should / shouldn’t, some / any, phong tục Tết |
| 7 Television | câu hỏi Wh- (what, when, where, who, why, how, how often, what time), and / but / so / because |

**Không dùng thì quá khứ** (was, were, did, went, took…: đến Unit 8 mới học). Chuyện đã xảy ra thì kể bằng tiếng Việt (lời dẫn `nar`) hoặc bằng hiện tại đơn như Vụ 2 (“Muop goes between the bars”). Được dùng `can / can’t`, câu mệnh lệnh, `let’s`. Từ vựng ở mức lớp 6; từ nào mới phải có nghĩa (tệp `data.js` của vụ có `C.dict`).

## 3. Nhân vật dùng chung (đã có hình tạm trong `cases/chung.js`)

Thám tử (người chơi, “bạn”, mã `me`), không tên, nam hoặc nữ tuỳ người chơi chọn: luôn nói “I”, người khác gọi là “detective”.

| Mã | Tên tiếng Anh | Là ai | Ghi nhớ |
|---|---|---|---|
| `mai` | Ms. Mai | cô chủ nhiệm 6A, lập Câu lạc bộ Thám tử | |
| `long` | Mr. Long | bác bảo vệ trường | Vụ 4: nhận ra cách mở khoá; Vụ 5: kể mình từng là công an; Vụ 8: giúp trình bằng chứng |
| `hoa` | Mrs. Hoa | cô thư viện | |
| `lan` | Lan | 6A, nhà có tiệm bánh trên phố Bạch Đằng, cạnh nhà thám tử | |
| `minh` | Minh | 6A, cao, mê thể thao | |
| `nam` | Nam | 6A, đeo kính, mê rô-bốt và máy ảnh | |
| `phong` | Phong | 6B, hàng xóm của Lan, tự nhận là thám tử, đoán nhanh mà hay sai | dần thành bạn; Vụ 7 cùng thám tử lập **Đội thám tử Xứ Đông** |
| `hanh` | Grandma Hanh | bà nội của Lan | |
| `tuan` | Tuan | anh họ của Lan, 15 tuổi, phụ tiệm bánh Chủ nhật | |
| `thuha` | Thu Ha | phóng viên trẻ của *Báo Phố Bạch Đằng*, luôn cầm máy ảnh | |
| `muop` | Muop | mèo mướp màu cam nhà Lan | |
| `dung` | Dung | Vụ 3: nhân viên gian trò chơi ở khu vui chơi | bị xô ngã, trẹo chân, ngất một lúc rồi tỉnh, không sao |
| `dat` | Dat | Vụ 3: 15 tuổi, thủ phạm (đội tóc giả dài + mũ đỏ) | lấy gấu bông cho em gái ốm |
| `ngan` | Ngan | Vụ 3: em gái Đạt, đang ốm | |
| `tu` | Mr. Tu | Vụ 4: bác đầu bếp | gãy chân, đã được bó bột, không sao |
| `khang` | Khang | người làm thuê cho Công ty Quách Phát: mũ lưỡi trai đen, áo khoác tối màu | Vụ 4 xuất hiện, chạy thoát, đánh rơi danh thiếp; Vụ 6 bị Lực khai ra; Vụ 7 bị bắt, không nói ai thuê |
| `hung` | Mr. Hung | Vụ 5: chú bảo vệ bảo tàng, bạn cũ của bác Long | bị xô ngã từ phía sau, ngất một lúc, đã tỉnh, không sao |
| `binh` | Binh | Vụ 5: anh hướng dẫn viên bảo tàng, thủ phạm (ảnh đồng hồ bị ngược) | |
| `banam` | Mrs. Nam | Vụ 6: bà bán bánh chưng ở chợ | thùng hàng rơi trúng, ngất, bong gân, không sao |
| `luc` | Luc | Vụ 6: cậu phụ bán hàng, thủ phạm, khai ra “anh Khang” | |
| `quan` | Quan | Vụ 7: anh kỹ thuật viên rạp | bị điện giật nhẹ khi sửa máy chiếu, ngất, bỏng nhẹ tay, không sao |
| `vy` | Vy | 6B, tóc dài, ít nói, rất thích gấp giấy; **con gái ông Quách** (chưa ai biết cho tới Vụ 8) | người gấp hạc |
| `quach` | Mr. Quach | giám đốc Công ty Quách Phát | Vụ 8: xin lỗi, bỏ kế hoạch |

Nhân vật phụ chỉ có trong một vụ: tự đặt mã mới, khai hình tạm trong `data.js` của vụ bằng `TT.cast.looks.<mã> = TT.cast.looks.<mã> || { … }` (xem các khoá màu, kiểu tóc ở `cases/chung.js`).

## 4. Những hạt giống cho Vụ 8 (mỗi vụ phải gieo, bằng một ghi chú `C.notes` trên Bảng điều tra)

Vụ 8 loại dần bốn người bị nghi là người gấp hạc (Tuấn, chị Thu Hà, Nam, Vy) bằng **ai ở đâu lúc con hạc xuất hiện**. Vì vậy:

| Vụ | Con hạc nằm ở | Ai có mặt | Ai vắng (ghi rõ trong vụ) |
|---|---|---|---|
| 2 `bracelet` (đã có) | bậu cửa sổ phòng bà, phía vườn, sáng Chủ nhật | Tuấn, chị Thu Hà, Phong | — |
| 3 `teddy` | trên kệ phần thưởng của gian trò chơi | Vy (ngồi gấp giấy ở ghế đá gần đó, chỉ là người qua đường), chị Thu Hà (đến nhanh bất ngờ), Phong, Nam (đi chơi cùng lớp) | **Tuấn** đang phụ tiệm bánh cả ngày (bà Hạnh hoặc Lan nói) |
| 4 `recipe` | trên bậc cầu thang kho | Vy ngồi ăn trưa với bố ở bàn cạnh cửa sổ (bố chỉ được tả là “một người đàn ông mặc vest xám”, không nói tên), bác Long ăn trưa ở đó | — |
| 5 `stone` | cạnh tủ kính trưng bày | cả lớp 6A và 6B đi tham quan (Nam, Vy, Phong, Lan) | **chị Thu Hà** đang ở bệnh viện phỏng vấn người khác; chị tới bảo tàng **sau khi** con hạc đã được tìm thấy |
| 6 `tet` | trên mái lán sạp bánh chưng | Vy đi chợ hoa cùng gia đình | **Nam** ở câu lạc bộ rô-bốt cả buổi sáng (có ảnh đội rô-bốt kèm giờ) |
| 7 `film` | trên ghế hàng đầu của rạp | Vy (6B đi xem buổi chiếu) | — |

Mọi con hạc: gấp bằng **giấy trắng**, chữ in hoa viết bằng **mực xanh**. Vụ 8 tự chọn thêm chi tiết nét chữ / loại giấy để chỉ ra Vy.

Các manh mối của tuyến Quách Phát mà Vụ 8 sẽ dùng lại (mỗi vụ phải có đúng các thứ này, đúng chữ):
- Vụ 4: **danh thiếp** Khang đánh rơi: `QUACH PHAT COMPANY · Khang · Assistant` (manh mối `rc_card`); bác Long nói cách mở khoá kho “bằng một sợi dây thép nhỏ” là cách bác từng thấy “hồi còn làm việc cũ” (chưa nói là công an).
- Vụ 6: lời khai của Lực: “Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi.” (manh mối `tt_luc`).
- Vụ 7: **lịch phát sóng** tối hôm đó: trận bóng bị hoãn vì mưa (manh mối `fm_schedule`); Khang bị bắt nhưng không nói ai thuê.

## 5. Tiệm bánh nhà Lan (tuyến `bakery`)
- Vụ 2: thư hỏi mua của Quách Phát, bố Lan từ chối.
- Vụ 3–5: nhắc nhẹ (Lan buồn vì vắng khách; chị Thu Hà viết bài về phố cổ).
- Chuyện nhỏ `review` (sau Vụ 5): ai đó viết nhận xét xấu, bịa về tiệm bánh.
- Vụ 6: Tết vắng khách vì tin đồn bánh hỏng, cả nhà tính bán tiệm.
- Vụ 8: tiệm bánh được cứu, bà Hạnh mời cả phố ăn bánh.

## 6. Quy tắc nội dung (không được phá)
- Không giết người, không máu me, không dao, không súng. Người bị thương luôn qua khỏi, nói rõ là đã ổn.
- Không chép nhân vật, cốt truyện, hình ảnh của truyện hay trò chơi có sẵn.
- Không cần mạng, không dùng AI: mọi câu trả lời được chấm bằng mẫu có sẵn.
- Lời thoại tự nhiên, vui, hợp trẻ lớp 6; mỗi câu tiếng Anh có bản tiếng Việt đi kèm.
