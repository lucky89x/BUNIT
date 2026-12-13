# Việc của bố mẹ: vẽ hình nhân vật bằng ChatGPT

Trong game có nhiều nhân vật chưa có hình thật. **Chưa có hình thì game tự vẽ hình tạm, nên con vẫn chơi bình thường, không có gì bị chặn.** Có hình thật thì nhân vật đẹp hơn và dễ nhận ra hơn. Bố mẹ rảnh lúc nào thì vẽ lúc ấy, theo thứ tự ở bảng bên dưới.

Mọi câu lệnh nằm trong tệp `hinh-anh/CAU-LENH-NHAN-VAT.md` ([mở trên GitHub](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md)). Mỗi nhân vật có 2 câu lệnh: **A** (bảng tư thế đi lại) và **B** (chân dung 5 nét mặt).

## Các bước cho một nhân vật

1. **Tải sẵn bốn tệp** (chỉ cần làm một lần). Nếu máy đã có thư mục game thì các tệp này nằm sẵn trong đó, theo đường dẫn ở cột thứ hai. Nếu không, bấm "tải về" rồi bấm chuột phải vào ảnh, chọn **Lưu hình ảnh thành…**

   | Tệp | Đường dẫn trong thư mục game | Trên GitHub | Tải về |
   |---|---|---|---|
   | khuôn bảng tư thế 15 ô | `hinh-anh/khuon-mau/khuon-nhan-vat.png` | [xem](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/khuon-mau/khuon-nhan-vat.png) | [tải về](https://raw.githubusercontent.com/lucky89x/BUNIT/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/khuon-mau/khuon-nhan-vat.png) |
   | ảnh thám tử trai (để cùng nét vẽ) | `hinh-anh/nhan-vat/boy.png` | [xem](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/nhan-vat/boy.png) | [tải về](https://raw.githubusercontent.com/lucky89x/BUNIT/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/nhan-vat/boy.png) |
   | ảnh thám tử gái (dùng thay ảnh trên cũng được) | `hinh-anh/nhan-vat/girl.png` | [xem](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/nhan-vat/girl.png) | [tải về](https://raw.githubusercontent.com/lucky89x/BUNIT/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/nhan-vat/girl.png) |
   | khuôn chân dung 5 ô | `hinh-anh/khuon-mau/khuon-chan-dung.png` | [xem](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/khuon-mau/khuon-chan-dung.png) | [tải về](https://raw.githubusercontent.com/lucky89x/BUNIT/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/khuon-mau/khuon-chan-dung.png) |

2. **Vẽ bảng tư thế (câu lệnh A).** Mở ChatGPT (chatgpt.com), bấm **Đoạn chat mới**. Bấm dấu **+** (hoặc kẹp giấy) để đính kèm **hai tệp**: `khuon-nhan-vat.png` và `boy.png` (hoặc `girl.png`). Mở mục của nhân vật trong tệp câu lệnh (bấm link ở bảng bên dưới), sao chép nguyên khung chữ **A. Bảng tư thế**, dán vào ô chat rồi gửi. (Riêng chó Vàng: chỉ đính kèm ảnh thám tử, không cần khuôn 15 ô.)
3. **Xem kết quả bảng tư thế** (thiếu điều nào thì gõ "Please draw it again: …" kèm điều còn thiếu, ví dụ "the background must be transparent"):
   - [ ] Đủ **15 ô**: 3 cột × 5 hàng (riêng chó Vàng là 9 ô: 3 cột × 3 hàng).
   - [ ] Các ô **bằng nhau**, nhân vật ở giữa ô, cùng một cỡ trong mọi ô.
   - [ ] **Nền trong suốt** (không có màu nền, không có bóng dưới chân).
   - [ ] **Không có chữ**, không số, không đường kẻ ô.
   - [ ] Ô nào cũng **cùng một người**: cùng tóc, cùng màu áo; có đủ những chi tiết **in đậm** trong ghi chú của mục ấy (nhất là chi tiết ghi **(manh mối)**).
4. **Vẽ chân dung (câu lệnh B).** Vẫn trong đoạn chat đó (hoặc đoạn chat mới), đính kèm `khuon-chan-dung.png` và **ảnh bảng tư thế vừa vẽ**, dán khung chữ **B. Chân dung**, gửi. Kiểm tra: **5 khuôn mặt** xếp một hàng, các ô bằng nhau, nền xanh nhạt, không có chữ, đúng là người ở bảng tư thế.
5. **Lưu ảnh** về máy (bấm vào ảnh, chọn tải xuống). Đặt tên như dòng **Lưu ảnh** trong mục, ví dụ `nga-sheet.png` và `chan-dung-nga.png` (mục nào không có dòng này thì cứ đặt `<mã>-sheet.png` và `chan-dung-<mã>.png`).
6. **Gửi cho Claude** trong khung chat: đính kèm ảnh và ghi rõ tên, ví dụ "nga – bảng tư thế", "nga – chân dung". Claude sẽ cắt ảnh, đưa vào game và gửi lại bản mới.

Mẹo: nếu bảng 15 ô bị lộn xộn, bảo ChatGPT vẽ lại **từng hàng một** (3 tư thế một lần), đính kèm ảnh đã vẽ và ghi "Same character as the attached image."

## Thứ tự nên vẽ

Xếp theo lúc con gặp nhân vật. Bấm "mục …" để mở đúng câu lệnh.

### 1. Cần trước (Bản 1.1, khoảng 2/1/2027)

Con gặp vụ tập VT01 *Cá treo trên móc* trước (bác Nga ở đồn công an là người gợi ý), rồi Vụ 5 *Viên đá trong tủ kính* và hai chuyện nhỏ sau nó (*Lời chê bịa đặt*, *Cuốn sổ cũ của bác Long*).

| Thứ tự | Nhân vật | Mã | Gặp ở | Câu lệnh | Gửi gì |
|---|---|---|---|---|---|
| 1 | Bác Nga, công an phường | `nga` | VT01, Tủ vụ án, *Cuốn sổ cũ của bác Long* | [mục 18](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#18-bác-nga-nga--công-an-phường-đồng-nghiệp-cũ-của-bác-long-vt01-tủ-vụ-án-chuyện-nhỏ-cuốn-sổ-cũ-của-bác-long) | 2 ảnh: bảng tư thế + chân dung (đồng phục xanh rêu) |
| 2 | Bà Lụa, chủ tiệm tạp hoá | `lua` | VT01 (cả VT07 sau này) | [mục 19](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#19-bà-lụa-lua--chủ-tiệm-tạp-hoá-vt01-vt07) | 2 ảnh: bảng tư thế + chân dung |
| 3 | Bé Bống, 8 tuổi | `bong` | VT01 | [mục 20](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#20-bé-bống-bong--cô-bé-8-tuổi-cùng-phố-tiệm-tạp-hoá-vt01) | 2 ảnh: bảng tư thế + chân dung (thấy rõ đôi dép nhỏ) |
| 4 | Bé Tũn, cháu bà Lụa | `tun` | VT01 (cả VT07) | [mục 21](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#21-bé-tũn-tun--cháu-bà-lụa-5-tuổi-vt01-vt07) | 2 ảnh: bảng tư thế + chân dung |
| 5 | Chó Vàng | `vang` | VT01 | [mục 22](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#22-chó-vàng-vang--con-chó-nhà-bên-tiệm-tạp-hoá-vt01) | bảng **9 ô** (3 × 3) + chân dung |
| 6 | Chú Hùng, bảo vệ bảo tàng | `hung` | Vụ 5 *Viên đá trong tủ kính* | [mục 11](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#11-chú-hùng-hung--chú-bảo-vệ-bảo-tàng-bạn-cũ-của-bác-long-vụ-5) | 2 ảnh: bảng tư thế + chân dung |
| 7 | Anh Bình, hướng dẫn viên | `binh` | Vụ 5 | [mục 12](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#12-anh-bình-binh--anh-hướng-dẫn-viên-bảo-tàng-vụ-5) | 2 ảnh: bảng tư thế + chân dung |
| 8 | Ông Toàn, mê sưu tầm đá | `toan` | Vụ 5 | [mục 23](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#23-ông-toàn-toan--ông-khách-mê-sưu-tầm-đá-vụ-5) | 2 ảnh: bảng tư thế + chân dung |
| 9 | Chị Hiền, bán vé ở bảo tàng | `hien` | Vụ 5 | [mục 24](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#24-chị-hiền-hien--chị-bán-vé-và-đồ-lưu-niệm-ở-sảnh-bảo-tàng-vụ-5) | 2 ảnh: bảng tư thế + chân dung |
| 10 | Chị Thu Hà, phóng viên | `thuha` | Vụ 5 và gần như mọi vụ sau | [mục 3](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#3-chị-thu-hà-thuha--phóng-viên-báo-phố-bạch-đằng) | 2 ảnh: bảng tư thế + chân dung |
| 11 | Vy, lớp 6B | `vy` | Vụ 5 và các vụ sau | [mục 16](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#16-vy-vy--lớp-6b-rất-thích-gấp-giấy-vụ-3--vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 12 | Bà Hạnh, bà nội Lan | `hanh` | *Lời chê bịa đặt*, Vụ 6, Vụ 8 | [mục 1](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#1-bà-hạnh-hanh--bà-nội-của-lan) | 2 ảnh: bảng tư thế + chân dung |
| 13 | Mèo Mướp | `muop` | *Lời chê bịa đặt*, *Mướp đi lạc ra hồ* | [mục 4](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#4-mèo-mướp-muop--mèo-của-nhà-lan) | ảnh mèo nằm ngủ + chân dung |
| 14 | Ông Tâm, khách khó tính | `ongtam` | *Lời chê bịa đặt* (cả Mùa 2) | [mục 25](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#25-ông-tâm-ongtam--khách-quen-khó-tính-của-tiệm-bánh-chuyện-nhỏ-lời-chê-bịa-đặt-mùa-2-vụ-1) | 2 ảnh: bảng tư thế + chân dung |
| 15 | Cô Kim, chủ quán trà | `cokim` | *Lời chê bịa đặt*, Vụ 8 | [mục 26](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#26-cô-kim-cokim--chủ-quán-trà-gần-tiệm-bánh-chuyện-nhỏ-lời-chê-bịa-đặt-vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 16 | Anh Sang, anh sinh viên | `sang` | *Lời chê bịa đặt*, Vụ 8 | [mục 27](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#27-anh-sang-sang--anh-sinh-viên-hay-ngồi-ghế-dài-trước-tiệm-bánh-chuyện-nhỏ-lời-chê-bịa-đặt-vụ-8) | 2 ảnh: bảng tư thế + chân dung |

### 2. Phần còn lại của Mùa 1

Theo thứ tự các vụ con sắp chơi; cuối bảng là người của các vụ con đã chơi (dùng khi con chơi lại).

| Thứ tự | Nhân vật | Mã | Gặp ở | Câu lệnh | Gửi gì |
|---|---|---|---|---|---|
| 17 | Bà Năm, bán bánh chưng | `banam` | Vụ 6 *Dấu chân trong bột*, Vụ 8 | [mục 13](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#13-bà-năm-banam--bà-bán-bánh-chưng-ở-chợ-cũ-vụ-6-vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 18 | Lực, phụ bán hàng | `luc` | Vụ 6 | [mục 14](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#14-lực-luc--cậu-phụ-bán-hàng-của-bà-năm-17-tuổi-vụ-6) | 2 ảnh: bảng tư thế + chân dung |
| 19 | Bà Xuân, bán mứt Tết | `baxuan` | Vụ 6 | [mục 34](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#34-bà-xuân-baxuan--bà-bán-mứt-tết-ở-sạp-bên-cạnh-vụ-6) | 2 ảnh: bảng tư thế + chân dung (thấy rõ guốc gỗ, cái kéo) |
| 20 | Khoa, cháu bà Năm | `khoa` | Vụ 6 | [mục 35](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#35-khoa-khoa--cháu-nội-bà-năm-16-tuổi-vụ-6) | 2 ảnh: bảng tư thế + chân dung (thấy rõ giày to) |
| 21 | Ông Thọ, ông đồ | `ongtho` | Vụ 6 | [mục 36](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#36-ông-thọ-ongtho--ông-đồ-viết-chữ-ở-chợ-tết-vụ-6) | 2 ảnh: bảng tư thế + chân dung |
| 22 | Cô Sáu, bán cá | `cosau` | *Mướp đi lạc ra hồ* | [mục 37](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#37-cô-sáu-cosau--cô-bán-cá-ở-công-viên-bờ-hồ-chuyện-nhỏ-mướp-đi-lạc-ra-hồ) | 2 ảnh: bảng tư thế + chân dung |
| 23 | Chú Vui, bán bóng bay | `chuvui` | *Mướp đi lạc ra hồ* | [mục 38](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#38-chú-vui-chuvui--chú-bán-bóng-bay-gần-cây-cầu-đỏ-chuyện-nhỏ-mướp-đi-lạc-ra-hồ) | 2 ảnh: bảng tư thế + chân dung |
| 24 | Bà Liên, tập thể dục | `balien` | *Mướp đi lạc ra hồ* | [mục 39](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#39-bà-liên-balien--bà-cụ-tập-thể-dục-ở-bờ-hồ-chuyện-nhỏ-mướp-đi-lạc-ra-hồ) | 2 ảnh: bảng tư thế + chân dung |
| 25 | Khang | `khang` | Vụ 7 *Trận bóng không có thật* (đã gặp ở Vụ 4) | [mục 10](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#10-khang-khang--người-làm-thuê-cho-công-ty-quách-phát-vụ-4-vụ-7) | 2 ảnh: bảng tư thế + chân dung |
| 26 | Anh Quân, kỹ thuật viên rạp | `quan` | Vụ 7 | [mục 15](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#15-anh-quân-quan--kỹ-thuật-viên-rạp-chiếu-phim-sao-mai-vụ-7) | 2 ảnh: bảng tư thế + chân dung |
| 27 | Ông Kiên, chủ rạp | `kien` | Vụ 7 | [mục 40](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#40-ông-kiên-kien--chủ-rạp-chiếu-phim-sao-mai-vụ-7) | 2 ảnh: bảng tư thế + chân dung |
| 28 | Cô Trâm, bán bỏng ngô | `tram` | Vụ 7 | [mục 41](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#41-cô-trâm-tram--cô-bán-bỏng-ngô-ở-sảnh-rạp-vụ-7) | 2 ảnh: bảng tư thế + chân dung |
| 29 | Bà Tuyết, bán nước chè | `tuyet` | Vụ 7 | [mục 42](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#42-bà-tuyết-tuyet--bà-bán-nước-chè-ở-hẻm-sau-rạp-vụ-7) | 2 ảnh: bảng tư thế + chân dung |
| 30 | Anh Tuấn, anh họ Lan | `tuan` | Vụ 8 *Phiên họp ở Uỷ ban* | [mục 2](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#2-anh-tuấn-tuan--anh-họ-của-lan-15-tuổi) | 2 ảnh: bảng tư thế + chân dung |
| 31 | Bác Tư, đầu bếp | `tu` | Vụ 8 (đã gặp ở Vụ 4) | [mục 9](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#9-bác-tư-tu--bác-đầu-bếp-chủ-nhà-hàng-bếp-nhà-tư-vụ-4-vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 32 | Ông Quách, bố Vy | `quach` | Vụ 8 (người vest xám ở Vụ 4 dùng chung ảnh này) | [mục 17](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#17-ông-quách-quach--giám-đốc-công-ty-quách-phát-bố-của-vy-vụ-4-6-8) | 2 ảnh: bảng tư thế + chân dung |
| 33 | Ông Thanh, chủ hiệu sách | `thanh` | Vụ 8 | [mục 43](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#43-ông-thanh-thanh--chủ-hiệu-sách-cũ-trên-phố-bạch-đằng-vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 34 | Chị Ngọc, cán bộ phường | `ngoc` | Vụ 8 | [mục 44](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#44-chị-ngọc-ngoc--cán-bộ-uỷ-ban-phường-vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 35 | Bà Diệp, chủ tịch phường | `diep` | Vụ 8 | [mục 45](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#45-bà-diệp-diep--chủ-tịch-uỷ-ban-phường-vụ-8) | 2 ảnh: bảng tư thế + chân dung |
| 36 | Anh Dũng, gian ném lon | `dung` | Vụ 3 (con đã chơi; dùng khi chơi lại) | [mục 6](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#6-anh-dũng-dung--nhân-viên-gian-trò-chơi-ném-lon-vụ-3) | 2 ảnh: bảng tư thế + chân dung |
| 37 | Anh Đạt, anh của bé Ngân | `dat` | Vụ 3 (đã chơi) | [mục 7](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#7-anh-đạt-dat--anh-trai-của-bé-ngân-15-tuổi-vụ-3) | 2 ảnh: bảng tư thế + chân dung (cả bảng hoá trang trong mục) |
| 38 | Bé Ngân | `ngan` | Vụ 3 (đã chơi) | [mục 8](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#8-bé-ngân-ngan--em-gái-anh-đạt-vụ-3) | chân dung trước, bảng tư thế để sau |
| 39 | Bà Thoa, bán bóng bay | `thoa` | Vụ 3 (đã chơi) | [mục 28](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#28-bà-thoa-thoa--bà-bán-bóng-bay-ở-khu-vui-chơi-vụ-3) | 2 ảnh: bảng tư thế + chân dung |
| 40 | Bé Ti, 6 tuổi | `ti` | Vụ 3 (đã chơi) | [mục 29](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#29-bé-ti-ti--cậu-bé-6-tuổi-ở-khu-vui-chơi-vụ-3) | 2 ảnh: bảng tư thế + chân dung |
| 41 | Chị Chi, bán kem | `chi` | Vụ 3 (đã chơi) | [mục 30](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#30-chị-chi-chi--chị-bán-kem-17-tuổi-vụ-3) | 2 ảnh: bảng tư thế + chân dung |
| 42 | Cô Yến, tiệm hoá trang | `yen` | Vụ 3 (đã chơi) | [mục 31](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#31-cô-yến-yen--chủ-tiệm-đồ-hoá-trang-sao-mai-vụ-3) | 2 ảnh: bảng tư thế + chân dung |
| 43 | Anh Bảo, phục vụ bàn | `bao` | Vụ 4 (đã chơi) | [mục 32](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#32-anh-bảo-bao--anh-phục-vụ-bàn-19-tuổi-vụ-4) | 2 ảnh: bảng tư thế + chân dung |
| 44 | Cô Oanh, quán bún | `oanh` | Vụ 4 (đã chơi) | [mục 33](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#33-cô-oanh-oanh--chủ-quán-bún-đối-diện-vụ-4) | 2 ảnh: bảng tư thế + chân dung (thấy rõ cuốn sổ xanh lá) |
| 45 | (Tuỳ chọn) Lan mặc đồ ở nhà | `lan` | ở nhà Lan | [mục 5](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#5-tuỳ-chọn-lan-mặc-đồ-ở-nhà) | 1 ảnh, ghi "lan-nha" |

Người đàn ông mặc vest xám ở Vụ 4 (`greysuit`) dùng chung ảnh ông Quách, không cần vẽ.

### 3. Mùa 2: để sau, chưa cần

Câu lệnh sẽ được viết khi làm từng vụ; bây giờ bố mẹ chưa phải làm gì.

| Thứ tự | Nhân vật | Mã | Gặp ở | Câu lệnh | Gửi gì |
|---|---|---|---|---|---|
| 46 | Ông Tâm đeo tạp dề thợ | `ongtam` | Mùa 2, Vụ 1 | [mục 25, câu lệnh C](https://github.com/lucky89x/BUNIT/blob/claude/serene-wright-cruvkx/tham-tu-tieng-anh/hinh-anh/CAU-LENH-NHAN-VAT.md#25-ông-tâm-ongtam--khách-quen-khó-tính-của-tiệm-bánh-chuyện-nhỏ-lời-chê-bịa-đặt-mùa-2-vụ-1) | để sau, chưa cần |
| 47 | Hiếu, thủ môn lớp 8 | `hieu` | Mùa 2, Vụ 1 | chưa có | để sau, chưa cần |
| 48 | Rô-bốt Frog; rô-bốt Bi | `frog`, `bi` | Mùa 2, Vụ 1 | chưa có | để sau, chưa cần |
| 49 | Cô Aoki; Haru Ota; anh Trí; Vi Vu | `aoki`, `haru`, `tri`, `vivu` | Mùa 2, Vụ 2 | chưa có | để sau, chưa cần |
| 50 | Chú Vĩnh (thêm bảng tay bó bột); bác Lành; rô-bốt Dusty | `vinh`, `lanh`, `dusty` | Mùa 2, Vụ 3 | chưa có | để sau, chưa cần |
| 51 | Ông Sửu; anh Hào; Khang không đội mũ | `suu`, `hao`, `khang` | Mùa 2, Vụ 4 | chưa có | để sau, chưa cần |
| 52 | Ông Ota; bác Kimura; Ton; Linnea; OTAM | `ota`, `kimura`, `ton`, `linnea`, `otam` | Mùa 2, Vụ 5 | chưa có | để sau, chưa cần |
| 53 | (Tuỳ chọn) Haru mặc áo bảo vệ | `haru` | Mùa 2, Vụ 6 | chưa có | để sau, chưa cần |
| 54 | Cô Duyên (thêm bảng tay bó bột); ông Quyết | chưa có mã | VT02 | chưa có | để sau, chưa cần |
| 55 | Bà Cúc; anh Phúc; ông Lam; ông Lâm | chưa có mã | VT03 | chưa có | để sau, chưa cần |
| 56 | Anh Lộc (thêm bảng chân bó bột, nạng); Đức | chưa có mã | VT04 | chưa có | để sau, chưa cần |
| 57 | Khôi, lớp 7 | chưa có mã | VT05 | chưa có | để sau, chưa cần |
| 58 | Chị Quyên; ông Cường; bác bảo vệ hồ | chưa có mã | VT06 | chưa có | để sau, chưa cần |
| 59 | Anh Kiệt | chưa có mã | VT07 | chưa có | để sau, chưa cần |
| 60 | Bà Ueda | chưa có mã | VT08 | chưa có | để sau, chưa cần |
| 61 | Ông Ishida (thêm bảng tay đeo đai); ông Kondo | chưa có mã | VT09 | chưa có | để sau, chưa cần |
| 62 | Cụ Thìn; ông Hưởng | chưa có mã | VT10 | chưa có | để sau, chưa cần |
