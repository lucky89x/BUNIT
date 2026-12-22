# Phim hoạt hình "Thám tử tiếng Anh": bản thiết kế (làm thử Tập 1)

Ngày 22/12/2026. Chủ dự án đã đồng ý: nhân vật chính là **bạn nữ**, làm thử **Tập 1 "Hộp bút màu đỏ"**, và **bỏ mọi khung giao diện của game** để phim chạy thành một mạch tự nhiên.

## 1. Để làm gì

Biến mỗi vụ án trong game thành một tập phim 7–10 phút đăng YouTube cho học sinh lớp 6: xem một câu chuyện thám tử, nghe và đọc tiếng Anh đúng tầm bài học. Tập 1 là bản thử để chủ dự án xem hình, nghe tiếng, rồi quyết có làm cả Mùa 1 (khoảng 18 video) không.

- **Phải có:** nhân vật, phòng, đồ vật giống hệt trong game; mỗi tập một câu chuyện trọn vẹn; tiếng Anh không vượt Unit của vụ.
- **Không làm:** quay màn hình lúc chơi game; sinh video bằng AI; đổi cốt truyện của vụ án.
- **Thất bại nếu:** phim trông như game đang được chơi (còn nút, sao, bảng việc cần làm); nhân vật mỗi cảnh một kiểu; tiếng Anh sai.

## 2. Các cách đã cân nhắc

1. **Dựng từ chính bộ vẽ của game (chọn).** Thêm một "máy quay phim" đọc kịch bản tập phim, vẽ từng khung hình bằng đúng các hàm vẽ phòng, đồ vật, nhân vật của game, rồi chụp lại thành video. Nhân vật nhất quán tuyệt đối, không tốn tiền hình, sửa kịch bản là quay lại được. Điểm yếu: góc nhìn từ trên xuống, nhân vật không có nét mặt (bù bằng chân dung năm nét mặt trong bong bóng thoại và máy quay phóng gần).
2. **Tranh minh hoạ chuyển động** (vẽ cảnh mới bằng AI, cho chữ và hình trượt): đẹp kiểu điện ảnh hơn nhưng phải vẽ rất nhiều, nhân vật dễ lệch giữa các cảnh.
3. **Sinh cả cảnh bằng AI video:** mỗi đoạn tối đa 30 giây, nhân vật lệch, tốn hạn mức, và là kiểu nội dung YouTube đang siết.

## 3. Phim trông thế nào

- Khung 1920×1080, 30 hình/giây. Phòng của game lấp đầy khung; máy quay đi theo và phóng gần người đang nói.
- **Thoại tiếng Anh** hiện trong bong bóng ngay trên đầu người nói (có tên, chân dung theo nét mặt, chữ sáng dần theo tiếng). **Nghĩa tiếng Việt** là phụ đề ở đáy khung.
- **Lời dẫn tiếng Việt** (giọng người kể) là phụ đề nghiêng ở đáy khung. Người kể gọi thám tử là **An** (tên tạm, đổi ở một dòng trong kịch bản); các nhân vật vẫn gọi "detective" như trong game.
- **Thẻ** phủ lên cảnh khi cần: tên tập, manh mối (dùng hình manh mối của game), thời khoá biểu, "Bạn đoán xem" (đếm ngược rồi hiện đáp án), "Góc tiếng Anh" cuối tập, hé lộ tập sau.
- Không có nút, sao, dấu chấm than, biển tên cửa, bảng việc cần làm.

Khung một tập: cảnh bóng đen gây chuyện → tên tập → điều tra từng nơi → "Bạn đoán xem" → kết luận và cảnh kể lại sự thật → khép vụ, mầm của chuyện lớn → Góc tiếng Anh → hé lộ tập sau.

## 4. Cách làm (quyết định của người làm)

- `phim/may-quay.js`: tính thời gian, không vẽ. Mỗi cảnh được dịch sang đúng định dạng phim mở đầu của game (`js/core/opening.js`: đi, quay mặt, cầm, đặt, rơi…), nên chuyển động dùng lại bộ máy đã có kiểm thử. Thêm các bước riêng của phim: `say`, `nar`, `line`, `cam`, `emote`, `card`. Độ dài mỗi câu lấy từ tệp tiếng đã thu; chưa thu thì ước lượng theo số từ.
- `phim/san-khau.js` + `phim/phim.html`: vẽ khung hình ở giây thứ `t`. Mọi thứ tính từ `t` (không dùng đồng hồ thật, không số ngẫu nhiên), nên quay lại bao nhiêu lần cũng ra đúng hình đó.
- `phim/tap-01.js`: kịch bản Tập 1, lấy lời thoại từ `cases/pencil/story.js`; các câu đố của game thành hai lần "Bạn đoán xem".
- `tools/phim/long-tieng.js`: tạo giọng từng câu, trộn với nhạc nền và tiếng động của game (đều do game tự tổng hợp, không dùng tệp của ai). Giọng là phần **thay được**: bản thử dùng giọng máy chạy ngay trên máy này (Piper); khi có khoá Gemini thì đổi sang Gemini TTS mà không phải sửa kịch bản.
- `tools/phim/quay.js`: mở trang phim bằng Playwright, chụp từng khung, ghép bằng ffmpeg, lồng tiếng → MP4.
- Sản phẩm quay ra nằm ở `phim/ban-dung/` (không đưa lên git).

Phim là một trang riêng, chỉ đọc các tệp của game. Game chỉ thêm đúng một chỗ: `A.sharp` trong `js/art/sprites.js` cho phép vẽ đồ vật nét hơn khi máy quay phóng gần (mặc định bằng 1, game chạy y như cũ).

## 5. Kiểm tra

- Kiểm thử tự động (`tests/phim.test.js`): thời gian các cảnh nối đúng; câu nào cũng có người nói có thật; tiếng Anh của tập không vượt Unit của vụ; kịch bản không gọi tên phòng, đồ vật, manh mối không tồn tại.
- Xem lại bằng mắt các khung hình tiêu biểu của từng cảnh trước khi quay cả tập.

## 6. Để sau (ngoài bản thử)

Vẽ khoảng 16 nhân vật còn là hình tạm (cần cho Tập 2 trở đi); giọng đọc chính thức; ảnh bìa và trailer; các tập còn lại.
