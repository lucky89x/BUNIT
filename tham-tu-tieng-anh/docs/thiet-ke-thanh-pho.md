# Thành phố Thám tử — bản thiết kế

Bản này ghi lại những gì đã thống nhất, để làm dần từng bước mà không lạc hướng.

## 1. Mục tiêu

- Game là **một thành phố có nhiều vụ án**. Con là thám tử nhí, phá án từ dễ đến khó, vừa chơi vừa học tiếng Anh lớp 6 (sách Global Success).
- Con học đến Unit nào thì chơi đến vụ đó. Vụ mở đầu ngắn (khoảng 20 phút) để làm quen; vụ dài để sau.
- **Con phải tự tư duy.** Trợ giúp có nhưng đắt. Tuy vậy con **không bao giờ bị kẹt** và không bao giờ "hết sao là hết học".
- Game vẫn chạy hoàn toàn trên máy: bấm đúp `index.html`, không cần mạng, không dùng AI.

Không làm (ít nhất là chưa): chơi nhiều người, mua bán bằng tiền thật, tự đi bộ trên đường phố (đó là bước 2).

## 2. Ba cỡ vụ án

| Cỡ | Thời gian | Nội dung |
|---|---|---|
| Sự việc đột xuất | 3–5 phút | 3–5 câu hỏi, ôn lại từ của các vụ đã phá. Hiện ra bất ngờ khi đang đi trong phố. |
| Vụ ngắn | khoảng 20 phút | 1 địa điểm, 2–4 phòng, 2–3 nhân vật, khoảng 15 thử thách, 12–15 từ mới. |
| Vụ lớn | 60–90 phút | Nhiều chương, như “Chiếc cúp biến mất”. Mở khi đã phá đủ vụ ngắn. |

## 3. Danh sách vụ án theo Unit

| Vụ | Tên | Địa điểm | Unit | Trọng tâm |
|---|---|---|---|---|
| 1 | The Red Pencil Case (Hộp bút màu đỏ) | Trường học | 1 | đồ dùng học tập, hiện tại đơn, always / usually / sometimes / never |
| 2 | (sẽ viết) | Nhà bạn cùng lớp | 2 | phòng, đồ đạc, giới từ chỉ vị trí, there is / there are |
| 3 | (sẽ viết) | Khu vui chơi | 3 | tả ngoại hình, tính cách, hiện tại tiếp diễn |
| 4 | (sẽ viết) | Khu phố, nhà hàng | 4 | địa điểm, chỉ đường, so sánh hơn |
| 5 | (sẽ viết) | Bảo tàng | 5 | kỳ quan thiên nhiên, must / mustn't, danh từ đếm được / không đếm được |
| 6 | (sẽ viết) | Chợ Tết | 6 | Tết, should / shouldn't, some / any |
| 7 | (sẽ viết) | Rạp chiếu phim | 7 | phim và TV, câu hỏi Wh-, and / but / so / because |
| 8 | The Missing Trophy (Chiếc cúp biến mất) — **vụ lớn** | Trường học | 8 | quá khứ đơn |
| 9+ | (sau này) | Sân bay… | 9–12 | |

Các vụ diễn ra quanh trường THCS Sao Mai và thành phố, dùng lại các nhân vật đã vẽ (cô Mai, bác Long, cô Hoa, Minh, Phong, Lan, Nam) để không phải vẽ lại. Nhân vật mới: Claude gửi câu lệnh, bạn vẽ bằng ChatGPT; khi chưa có hình, game tự vẽ tạm.

## 4. Bản đồ thành phố (bước 1)

- Thay cho màn hình “Hồ sơ vụ án” là **bản đồ thành phố kiểu 2.5D** (nhìn chéo từ trên xuống): đường phố, nhà cửa, xe chạy, người đi lại.
- Thành phố **rộng, gồm 20 khu phố** (5 × 4), mỗi khu có tên: các khu dân cư (Hoa Sữa, Hoa Mai, Hoa Đào, chung cư Bình Minh), công viên Hồ Xanh, sân vận động, rừng thông… Có hơn 25 ngôi nhà, hơn 9 cửa tiệm (tạp hoá, bánh, sách, cà phê, thuốc, hoa, đồ chơi, kem, siêu thị), hơn 100 cây.
- Các nơi vào được (15 nơi): Nhà của thám tử, Trường Sao Mai, Thư viện, Bảo tàng, Sân bay, Cửa hàng đồ chơi, Tiệm tạp hoá, Khu vui chơi, Quảng trường, Nhà hàng, Chợ, Rạp chiếu phim, Đồn cảnh sát, Bệnh viện, Siêu thị. Mỗi nơi có tên tiếng Anh, phiên âm và nút nghe. Nơi chưa có vụ án thì báo “chưa có vụ án nào”.
- Bấm vào một nơi: thám tử **tự đi theo vỉa hè** tới đó, rồi hiện bảng vụ án của nơi ấy (tên, Unit, cỡ, số sao đã đạt). Bản đồ tự cuộn theo thám tử; kéo chuột để xem chỗ khác; có bản đồ nhỏ ở góc và danh sách địa điểm.
- Nơi có vụ mới thì **nháy dấu chấm than**; nếu ở ngoài màn hình thì có thẻ chỉ hướng ở mép.
- Trên đường đi có thể gặp **sự việc đột xuất** (làm ở đợt 2).
- Nhà cửa, cây, xe đều do Claude **dựng bằng Blender** rồi xuất thành hình (thư mục `hinh-anh/thanh-pho`), không dùng hình của ai khác.

## 5. Sao: thành tích và ví

- **Sao thành tích**: tổng số sao con kiếm được, **không bao giờ giảm**. Dùng để xếp cấp bậc thám tử và mở khoá vụ mới.
- **Sao trong ví**: để tiêu. Kiếm được bao nhiêu sao thì ví thêm bấy nhiêu.
- Tiêu sao vào: **kính lúp gợi ý** và **đồ ở cửa hàng** (thú cưng đi theo, huy hiệu, khung chân dung, đồ trang trí phòng, xe đạp).

## 6. Trợ giúp: đắt nhưng không bao giờ kẹt

Miễn phí, lúc nào cũng có:
- Trả lời sai → game **giải thích** bằng tiếng Việt vì sao sai.
- Sai 3 lần → game **hiện đáp án** kèm giải thích, rồi cho đi tiếp (chỉ được 1 sao).
- Bấm vào từ để xem nghĩa, nút “Dịch”, bài “Góc học tập”.
- Không biết đi đâu tiếp → nút “Gợi ý” chỉ đường **miễn phí** (bị lạc đường không phải là lúc học tiếng Anh).

Tốn sao (phải cân nhắc):
- **🔍 Kính lúp** trong lúc làm thử thách: lần 1 tốn **30 sao** (ví dụ: bỏ bớt một đáp án sai, đặt sẵn từ đầu câu), lần 2 tốn **50 sao** (gợi ý rõ hơn). Một câu đúng ngay lần đầu được 10 sao, nên một lần dùng kính lúp bằng công 3–5 câu.

Khi ví không đủ sao:
- Nút kính lúp mờ đi và ghi rõ còn thiếu bao nhiêu sao. Con vẫn làm tiếp được bằng các trợ giúp miễn phí ở trên.
- Con kiếm thêm sao bất cứ lúc nào bằng **“Luyện từ” ở nhà riêng** (ôn từ đã học, mỗi từ đúng +2 sao) và bằng các sự việc đột xuất.

## 7. Cuộc sống riêng của thám tử (đợt 2)

- **Nhà riêng**: tủ đồ (chọn thú cưng, khung chân dung), kệ huy hiệu các vụ đã phá, sổ từ vựng chung, bàn “Luyện từ”.
- **Cửa hàng** trong phố: mua đồ bằng sao trong ví.
- Bộ quần áo mới (cách A) thêm sau, khi có hình vẽ.

## 8. Thứ tự làm

- **Đợt 1**: bản đồ thành phố; Vụ 1 (Unit 1); vụ chiếc cúp thành vụ lớn số 8; sao thành tích và ví; kính lúp 30/50 sao; gợi ý chỉ đường miễn phí. Giữ nguyên tiến độ con đã chơi.
- **Đợt 2**: nhà riêng, cửa hàng, “Luyện từ”, sự việc đột xuất.
- **Đợt 3**: các vụ ngắn Unit 2–5, rồi Unit 6–7.
- **Bước 2 (sau này)**: tự đi bộ trên đường phố.

## 9. Ghi chú kỹ thuật (cho người làm)

- Mỗi vụ là một thư mục `cases/<id>/` (data.js, story.js, art.js) và tự ghi vào `TT.cases[id]` kèm `order`, `unit`, `size` ('short' | 'big'), `place` (nơi trên bản đồ).
- Vụ chiếc cúp đổi id từ `case1` thành `trophy`; tệp lưu cũ được chuyển tự động.
- Từ điển dùng chung nằm ở `cases/tu-dien.js`; mỗi vụ thêm từ riêng.
- Mã manh mối (clue id) phải khác nhau giữa các vụ vì hình manh mối dùng chung một bảng.
- Hồ sơ người chơi có thêm `earned` (sao thành tích), `wallet` (ví), `items` (đồ đã mua).
- Bản đồ: `js/world/city.js` xếp thành phố trên lưới ô vuông (đường ở `RX`, `RY`; mỗi vật là `{k, x, y, w, d}`; mỗi nơi vào được có `door` trên đường phía nam). `js/ui/city.js` vẽ kiểu 2.5D: một ô đất là hình thoi 64 × 32 điểm ảnh, vật ở xa vẽ trước, vật ở gần vẽ sau.
- Hình thành phố: chạy `python3 -I tools/blender/thanh-pho.py` (cần `pip install bpy`) để dựng lại toàn bộ; thêm tên là chỉ dựng những hình đó. Tệp `hinh-anh/thanh-pho/danh-sach.js` ghi kích thước và điểm đặt của từng hình, do công cụ tự viết.
- Thêm một toà nhà: viết hàm dựng trong `thanh-pho.py`, thêm vào `BUILD`, chạy công cụ, rồi đặt vào một khu trong `js/world/city.js`. Bài kiểm thử `tests/city.test.js` báo nếu nhà đè lên nhau hay lấn ra đường.
