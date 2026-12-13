# Cửa hàng, tủ đồ và phương tiện (mua bằng sao)

## Vì sao
Học sinh kiếm sao khi phá án. Hiện sao trong ví chỉ dùng cho kính lúp gợi ý; Cửa hàng trên bản đồ còn treo
biển "sắp khai trương". Có chỗ tiêu sao làm bé muốn chơi tiếp, và mỗi món đồ là một từ tiếng Anh để học.

## Đã quyết (cùng anh Quý)
- Cách 3 "kết hợp": làm ngay cửa hàng, tủ đồ, phụ kiện, phương tiện; đồ nhỏ do **Blender dựng** (không bắt
  anh vẽ ảnh). Thám tử vẫn là ảnh anh vẽ; đồ được vẽ chồng lên ảnh.
- Phương tiện chạy trên **bản đồ thành phố**, đi nhanh hơn; trong phòng điều tra vẫn đi bộ.
- Phim mở đầu: tiếng Việt ẩn, bấm "Dịch" (đã làm).

## Đổi ngày 07/12: bán theo bộ, ảnh ChatGPT
Đồ Blender vẽ rời rồi chồng lên người trông không khớp, anh chê xấu, nên bỏ hết. Vẽ rời từng món thì
mặc kết hợp tự do sinh ra hàng trăm tổ hợp ảnh, nên cửa hàng bán **theo bộ**: 6 bộ đồ (mùa đông, học sinh,
nhà khoa học, siêu thám tử, mùa hè, thiên thần) và 3 xe, mỗi món là một bảng ảnh thám tử vẽ bằng ChatGPT
(18 ảnh, prompt ở `hinh-anh/PROMPT-CUA-HANG.md`). `tools/bo-do.py` căn ảnh ChatGPT về khuôn của game
(xoá nền, tìm 15 hình, căn chân, chỉnh cỡ theo chiều cao hình, tách áo). Màu áo phông vẫn tô trên mọi bộ.
Món chưa có ảnh ghi "Sắp có". Đi xe có mũ bảo hiểm vẽ sẵn trong ảnh. Phần dưới đây là thiết kế cũ.

## Cách làm cũ (quyết của Claude, ghi để anh xem lại)
- **Không dùng hình máy vẽ tạm cho "cả bộ đồ".** Thử thấy ảnh ChatGPT tách được vùng áo rất sạch, nên "bộ đồ"
  = đổi **màu áo** ngay trên ảnh của anh + phụ kiện. Đẹp hơn hình máy vẽ, không phải chờ vẽ.
- Ô đồ (mỗi ô mặc một món): **Kính** (kính râm, kính tròn), **Cổ** (khăn quàng đỏ, khăn len, nơ, huy
  chương), **Lưng** (áo choàng thám tử), **Áo** (6 màu),
  **Xe** (ván trượt, xe trượt scooter, xe đạp).
- Giá: phụ kiện 60–150 sao, màu áo 40, ván trượt 200, scooter 300, xe đạp 450 (cả mùa ~1.280 sao tối đa).
- Mỗi món có tên tiếng Anh, phiên âm, nút 🔊, nghĩa tiếng Việt. Có **mặc thử** trước khi mua.
- Mũ, nón (mũ bảo hiểm, nón lá, mũ len, vương miện) đã làm thử bằng Blender nhưng trông xấu nên bỏ, cùng
  lời nhắc đội mũ bảo hiểm; ba lô và đôi cánh cũng bỏ vì lý do đó. Sẽ thêm lại từ ảnh ChatGPT (món đồ vẽ riêng, 5 phía).
- Lưu trong hồ sơ: `items` (đã có) và `wear` mới; xuất/nhập tệp lưu giữ cả hai.
- Ảnh đồ: `tools/blender/phu-kien.py` dựng, chiếu 5 hướng như ảnh thám tử (trước, chéo trước, ngang, chéo
  sau, sau; hướng trái lật gương). Mốc đầu từng ô ảnh và mặt nạ áo do `tools/tach-ao.py` đo từ ảnh thám tử.
  Đổi màu áo bằng ghép màu trên canvas (không đọc điểm ảnh, vì chạy từ file:// không cho đọc).
- Xe đạp: thân trên của ảnh thám tử ngồi trên yên, chân đạp do game vẽ.

## Không làm lần này
- Đồ không hiện trên chân dung khi nói chuyện; phim mở đầu không có thám tử.
- Không bán thú cưng, khung chân dung, đồ trang trí phòng (để bản sau).
