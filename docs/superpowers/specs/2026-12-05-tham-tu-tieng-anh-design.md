# Thám Tử Tiếng Anh — bản thiết kế

> **Cập nhật (sau bản đầu):** theo yêu cầu của người dùng, phần chấm câu tự viết bằng AI (Gemini) đã được **bỏ hẳn**. Game tự chấm trên máy bằng danh sách các cách viết đúng và chỉ ra loại lỗi (chính tả, thiếu dấu nháy, thứ tự, thiếu/thừa từ). Các mục nói về AI bên dưới chỉ còn giá trị lịch sử.

Ngày: 05/12/2026 · Trạng thái: đã duyệt (kèm bổ sung chấm câu bằng AI)

## 1. Mục đích

Một game phá án chạy trên máy tính, giúp học sinh THCS (lớp 6–9, chương trình
Global Success) học từ vựng và cấu trúc câu tiếng Anh. Người chơi là thám tử,
đi lại trong thế giới 2D, tìm manh mối, thẩm vấn nhân chứng và phá các vụ án
từ đơn giản đến phức tạp.

Lý do làm: trẻ chịu ngồi chơi cả tiếng nếu được tự tìm tòi, và muốn phá được án
thì buộc phải đọc hiểu và dùng tiếng Anh. Game là cái cớ, việc học là mục tiêu:
mỗi vụ án phải dạy được thật, có giải thích bằng tiếng Việt, chứ không chỉ để
giải trí.

## 2. Người chơi và hoàn cảnh

- Học sinh THCS, khoảng 11–16 tuổi. Giọng truyện dành cho tuổi teen, không trẻ
  con quá.
- Chơi một mình trên máy tính (bàn phím + chuột), không cần mạng.
- Một vụ án dài khoảng 1 giờ; thường sẽ không chơi hết trong một lần ngồi.

## 3. Mục tiêu, ngoài phạm vi, điều phải tránh

**Mục tiêu của bản đầu tiên**

1. Bộ khung game hoàn chỉnh: thế giới 2D đi lại được, hội thoại, sổ tay thám
   tử, các dạng thử thách tiếng Anh, tự động lưu, tóm tắt khi chơi tiếp.
2. Một vụ án trọn vẹn mức lớp 6, chơi hết khoảng 1 giờ.
3. Bấm đúp một tệp là chơi, không cài đặt, không cần mạng.
4. Thêm vụ án mới sau này chủ yếu là viết nội dung (truyện, bản đồ, thử thách),
   không phải viết lại bộ khung.

**Ngoài phạm vi bản đầu tiên**

- Vụ án cho lớp 7, 8, 9 (chỉ hiện ô "Sắp ra mắt" ở màn chọn vụ án).
- Chơi qua mạng, tài khoản, bảng điểm chung, trang quản lý cho giáo viên.
- Điện thoại, máy tính bảng, màn hình cảm ứng.
- Gọi dịch vụ bên ngoài, trừ việc chấm câu tự viết bằng AI (mục 6.4), là phần
  tuỳ chọn.
- Ứng dụng "Chuyển text thành giọng nói" đang có trong kho mã: không đụng tới.

**Điều phải tránh (dù chạy được vẫn coi là hỏng)**

- Bài trắc nghiệm đội lốt game: cốt truyện mỏng, thử thách không liên quan đến
  việc phá án.
- Đoán mò mà vẫn qua: chọn sai phải có giá (mất sao) và có giải thích.
- Tiếng Anh vượt xa trình độ lớp đang học, hoặc sai ngữ pháp, sai nghĩa.
- Nội dung bạo lực, kinh dị. Vụ án là mất đồ, trò tinh nghịch, hiểu lầm;
  không có án mạng.
- Sao chép nhân vật, tên, hình ảnh của truyện hay game có sẵn (ví dụ Conan).
  Nhân vật và cốt truyện phải là của riêng game.
- Mất tiến độ của người chơi.

## 4. Các cách làm đã cân nhắc

| Cách | Mô tả | Được | Mất |
|---|---|---|---|
| A. Tranh tĩnh | Mỗi địa điểm là một bức hình, bấm vào đồ vật và nhân vật | Làm nhanh, dồn sức cho nội dung | Ít cảm giác khám phá |
| **B. Thế giới 2D đi lại được** | Thám tử đi bằng phím trong các phòng; lại gần người thì nói chuyện, lại gần đồ vật thì soi; soi chứng cứ và thẩm vấn mở màn hình cận cảnh | Hấp dẫn nhất, trẻ tự tìm tòi | Công làm nhiều hơn, hình vẽ kiểu hoạt hình đơn giản |
| C. Bản đồ điểm | Bấm địa điểm trên bản đồ để di chuyển, mỗi nơi là tranh tĩnh | Ở giữa | Vẫn không tự đi khám phá được |

**Người dùng chọn B**, vì mục tiêu là giữ trẻ chơi được cả tiếng và khuyến
khích tìm tòi.

## 5. Người dùng đã quyết định

- Đối tượng: học sinh THCS; nội dung bám Global Success lớp 6–9.
- Mỗi vụ án khoảng 1 giờ.
- Tự động lưu; tắt đi chơi lại được; khi chơi tiếp có tóm tắt.
- Kết hợp tiếng Việt để dạy học, không chỉ để chơi.
- Thế giới 2D đi lại được (cách B).
- Nhân vật chính là thám tử học trò, theo tinh thần truyện thám tử thiếu niên.
- Làm trước 1 vụ án.
- Chạy offline, bấm đúp là chơi.

## 6. Game trông và chơi như thế nào

### 6.1 Các màn hình

1. **Màn mở đầu:** tên game, danh sách hồ sơ người chơi trên máy này, nút tạo
   hồ sơ mới (đặt tên, chọn thám tử nam hoặc nữ).
2. **Chọn vụ án:** Vụ 1 chơi được; ba ô lớp 7, 8, 9 ghi "Sắp ra mắt". Vụ đang
   chơi dở hiện tiến độ (chương mấy, bao nhiêu phút, bao nhiêu sao).
3. **Tóm tắt khi chơi tiếp:** hiện mỗi lần mở lại vụ đang dở. Gồm: chuyện gì
   đã xảy ra, đã tìm được manh mối nào, nghi phạm nào đã gặp, việc cần làm
   tiếp theo. Viết bằng tiếng Việt, kèm các từ khoá tiếng Anh của vụ án.
4. **Màn chơi chính (thế giới 2D):**

```
┌───────────────────────────────────────────────────────────────┐
│ VỤ ÁN 1: The Missing Trophy     Chương 2/5    ⏱ 18'    ⭐ 120  │
│ Việc cần làm: Hỏi bác bảo vệ về chiếc chìa khoá                │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│      [Phòng nhìn từ trên xuống: tủ kính, bàn, cửa…]           │
│                                                               │
│            🧍 thám tử          🧍 Mr. Long                    │
│                        (E) Nói chuyện                         │
│                                                               │
├───────────────────────────────────────────────────────────────┤
│ [📓 Sổ tay]  [🗺 Bản đồ]  [💡 Gợi ý]            [🔊] [⚙]      │
└───────────────────────────────────────────────────────────────┘
```

5. **Màn cận cảnh:** mở ra khi nói chuyện, soi đồ vật, đọc chứng cứ hoặc làm
   thử thách. Thế giới 2D mờ đi phía sau.

```
┌───────────────────────────────────────────────────────────────┐
│  [Chân dung]   Mr. Long — bảo vệ                    [🔊 Nghe] │
│                "I locked the door at five o'clock."           │
│                                               [Dịch] [Sổ tay] │
├───────────────────────────────────────────────────────────────┤
│  Chọn câu hỏi của bạn:                                        │
│   ▸ Where were you at 6 p.m.?                                 │
│   ▸ Where are you at 6 p.m.?                                  │
│   ▸ Where did you were at 6 p.m.?                             │
└───────────────────────────────────────────────────────────────┘
```

6. **Sổ tay thám tử** (mở bất cứ lúc nào), gồm 5 trang:
   - *Manh mối:* hình, tên tiếng Anh, mô tả, tìm thấy ở đâu.
   - *Nghi phạm:* chân dung, thông tin, lời khai đã thu được.
   - *Từ mới:* từ, phiên âm, nghĩa, câu ví dụ lấy từ vụ án, nút nghe.
   - *Góc học tập:* các mẫu câu đã gặp, giải thích bằng tiếng Việt, ví dụ.
   - *Tóm tắt vụ án:* giống màn tóm tắt khi chơi tiếp.
7. **Kết thúc vụ án:** lời giải, xếp hạng thám tử, số sao, độ chính xác, danh
   sách từ và mẫu câu đã học, các từ hay sai để ôn lại.

### 6.2 Điều khiển

- Đi: phím mũi tên hoặc W A S D.
- Tương tác với người/đồ vật ở gần: phím E hoặc phím cách, hoặc bấm chuột vào.
- Mọi nút và lựa chọn bấm bằng chuột; lựa chọn có thể chọn bằng phím số.
- Esc đóng màn cận cảnh hoặc sổ tay.

### 6.3 Một vụ án chạy như thế nào

Một vụ gồm 5 chương, mỗi chương 10–12 phút. Trong mỗi chương người chơi tự
do đi lại; game chỉ hiện "Việc cần làm" để không bị lạc. Chương sau mở khi đủ
điều kiện của chương trước.

| Chương | Việc chính | Tiếng Anh được luyện |
|---|---|---|
| 1. Hiện trường | Đi quanh, soi đồ vật, thu manh mối đầu tiên | Từ vựng đồ vật, nơi chốn; giới từ chỉ vị trí |
| 2. Thẩm vấn | Gặp nhân chứng, chọn đúng câu hỏi để lấy lời khai | Câu hỏi Wh-, hiện tại đơn, quá khứ đơn |
| 3. Chứng cứ | Tìm và đọc giấy tờ: thông báo, tin nhắn, thời khoá biểu, hoá đơn | Đọc hiểu, giờ giấc, mô tả người |
| 4. Lập luận | Đối chiếu lời khai với chứng cứ, tìm chỗ mâu thuẫn, xếp dòng thời gian | Đọc hiểu kỹ, từ nối, thì của động từ |
| 5. Kết án | Chọn thủ phạm, đưa chứng cứ, hoàn thành báo cáo vụ án | Xếp từ thành câu hoàn chỉnh, điền từ |

### 6.4 Các dạng thử thách tiếng Anh

Mỗi thử thách phải gắn với một việc của thám tử, không đứng riêng.

1. **Gọi tên vật chứng:** soi đồ vật, chọn đúng từ tiếng Anh cho nó.
2. **Chọn câu hỏi đúng:** ba câu hỏi, chỉ một câu đúng ngữ pháp và đúng ý.
3. **Xếp từ thành câu:** kéo hoặc bấm các ô từ theo đúng thứ tự.
4. **Điền từ:** chọn hoặc gõ từ còn thiếu trong câu.
5. **Đọc chứng cứ:** đọc một tài liệu ngắn, trả lời 2–3 câu hỏi về nó.
6. **Tìm mâu thuẫn:** chọn một lời khai và một chứng cứ trái ngược nhau.
7. **Xếp dòng thời gian:** sắp các sự kiện theo đúng thứ tự giờ.
8. **Nghe và chọn:** nghe một câu, chọn nội dung đúng. Nếu máy không có giọng
   đọc tiếng Anh thì dạng này tự chuyển thành đọc.
9. **Báo cáo kết án:** hoàn thành đoạn báo cáo ngắn bằng các câu đã học.

10. **Tự viết câu** (người dùng yêu cầu bổ sung): người chơi gõ cả một câu
    tiếng Anh, ví dụ viết câu hỏi cho nhân chứng hoặc một câu trong báo cáo.
    Chấm theo hai tầng:
    - *Không cần mạng:* so với danh sách các cách viết đúng soạn sẵn cho câu
      đó (bỏ qua hoa thường, dấu câu, khoảng trắng thừa, dạng viết tắt như
      don't / do not). Khớp thì chấm đúng ngay.
    - *Khi có mạng và đã nhập khoá API:* câu không khớp sẵn được gửi cho AI
      Gemini (Google AI Studio) chấm. AI trả về: đúng hay sai, câu sửa lại,
      nhận xét ngắn bằng tiếng Việt. Câu đúng ngữ pháp nhưng lạc ý vụ án thì
      tính là chưa đạt và nói rõ vì sao.
    - *Không có mạng, chưa có khoá, hoặc AI lỗi:* không chấm là sai. Game hiện
      câu mẫu và cho người chơi xếp lại câu đó bằng ô từ.

    Khoá API nhập một lần trong phần Cài đặt (dành cho phụ huynh hoặc giáo
    viên), chỉ lưu trên máy đó, không nằm trong mã game và không nằm trong
    tệp lưu xuất ra. Có nút "Kiểm tra kết nối". Game tự hỏi dịch vụ danh sách
    mô hình đang dùng được để chọn, không ghi cứng tên mô hình. Chỉ câu người
    chơi gõ và đề bài được gửi đi; không gửi tên hay tiến độ.

Ở mọi ô gõ, nếu bộ gõ tiếng Việt (Unikey) làm chữ bị thêm dấu thì game nhắc
tắt bộ gõ, không tính là trả lời sai.

### 6.5 Phần dạy học bằng tiếng Việt

- **Bấm vào bất kỳ từ tiếng Anh nào** trong hội thoại hay tài liệu: hiện nghĩa
  tiếng Việt, phiên âm, nút nghe; từ đó được thêm vào trang "Từ mới".
- **Nút "Dịch"** ở mỗi câu thoại: hiện bản dịch tiếng Việt của cả câu. Dùng
  miễn phí; không trừ sao, vì mục đích là hiểu được truyện.
- **Góc học tập:** lần đầu gặp một mẫu câu mới, game dừng lại hiện một thẻ bài
  học ngắn bằng tiếng Việt (cấu trúc, cách dùng, 2–3 ví dụ, một câu luyện
  nhanh). Thẻ được lưu vào sổ tay để xem lại.
- **Trả lời sai:** game nói rõ vì sao sai và vì sao đáp án kia đúng, bằng
  tiếng Việt, rồi cho làm lại.
- **Ôn lại trong lúc chơi:** từ nào trả lời sai sẽ được cài lại vào thử thách
  về sau trong cùng vụ án.
- **Tổng kết cuối vụ:** bảng từ và mẫu câu đã học, đánh dấu từ nào còn yếu.

### 6.6 Điểm, gợi ý, xếp hạng

- Làm đúng ngay lần đầu được nhiều sao nhất; mỗi lần sai được ít sao hơn.
  Không bao giờ bị kẹt: sai nhiều lần thì game dẫn tới đáp án kèm giải thích.
- Nút "Gợi ý" tốn sao: gợi ý bước 1 nói hướng đi, bước 2 nói gần như cụ thể.
- Kết án sai thủ phạm: không thua, nhưng mất sao và phải xem lại chứng cứ.
- Cuối vụ xếp hạng theo số sao (ví dụ: Thám tử tập sự, Thám tử, Thám tử tài
  ba, Thám tử lừng danh). Được chơi lại để nâng hạng.

### 6.7 Lưu tiến độ

- Tự động lưu sau mỗi hành động có ý nghĩa: thu manh mối, xong một lượt hội
  thoại, xong một thử thách, sang phòng khác. Không có nút "Lưu".
- Nhiều hồ sơ người chơi trên một máy, mỗi hồ sơ tiến độ riêng.
- Lưu ngay trong trình duyệt của máy đó. Vì vậy có thêm nút **Xuất tệp lưu**
  và **Nhập tệp lưu** để sao lưu hoặc chuyển sang máy khác.
- Mở lại vụ đang dở: hiện màn tóm tắt, rồi đặt người chơi đúng phòng và đúng
  bước đang dừng.

*Quyết định của người thiết kế:* giả định game chơi trên máy ở nhà, dùng một
trình duyệt quen. Lưu trong trình duyệt là cách chính. Để phòng trường hợp
máy dùng chung hoặc phòng máy tự xoá dữ liệu: nút "Nhập tệp lưu" nằm ngay màn
mở đầu, và cuối mỗi chương game nhắc nhẹ một lần "Xuất tệp lưu để sao lưu"
(bỏ qua được). Nếu game nhận ra trình duyệt không lưu được thì báo rõ cho
người chơi ngay từ màn mở đầu.

## 7. Vụ án 1: The Missing Trophy (Chiếc cúp biến mất)

Mức lớp 6. Bối cảnh: một trường THCS hư cấu, buổi chiều trước Ngày hội thể
thao. Chiếc cúp vàng bóng đá biến mất khỏi tủ kính phòng truyền thống trong
khoảng 16:30–17:30.

**Hướng truyện:** không phải trộm vì xấu bụng. Một học sinh lỡ tay làm gãy
quai cúp, sợ bị phạt nên giấu đi để tự dán lại, rồi nói dối về việc mình ở
đâu. Người chơi lần ra nhờ vết sơn vàng, lọ keo, dấu giày, và lời khai "ở thư
viện lúc 5 giờ" trái với thông báo thư viện đóng cửa lúc 4:30 hôm đó. Kết
truyện nói về sự trung thực.

**Quy mô dự kiến**

- 7–8 phòng: phòng truyền thống, hành lang, lớp 6A, thư viện, nhà thể chất,
  sân trường, phòng bảo vệ, phòng mỹ thuật.
- 4 nghi phạm và 2 nhân chứng, mỗi người có chân dung, tính cách, lời khai.
- Khoảng 12–15 manh mối, trong đó vài manh mối giấu phải tự đi tìm.
- Khoảng 45–60 từ vựng và 6–8 mẫu câu.
- Khoảng 60–80 lượt thử thách.

**Nội dung tiếng Anh, bám Global Success 6**

| Chủ đề (Unit) | Dùng trong vụ án |
|---|---|
| My New School (1) | Đồ dùng, phòng học, hoạt động ở trường; hiện tại đơn |
| My House (2) | Giới từ chỉ vị trí: in, on, under, behind, next to, between |
| My Friends (3) | Mô tả ngoại hình, tính cách; hiện tại tiếp diễn |
| Sports and Games (8) | Từ vựng thể thao; quá khứ đơn (was/were, động từ thường) |
| Xuyên suốt | Câu hỏi Wh-, giờ giấc, must / mustn't, should / shouldn't |

Danh sách từ được chọn theo chủ đề của các Unit trên. Người làm phải đối
chiếu với sách khi có thể; chỗ nào chưa đối chiếu được thì ghi rõ để người
dùng hoặc giáo viên rà lại.

## 8. Hình ảnh và âm thanh

- Toàn bộ hình do chương trình tự vẽ: nền phòng, đồ đạc, nhân vật đi lại (4
  hướng, có cử động bước chân), chân dung cận cảnh, hình chứng cứ. Không dùng
  tệp ảnh ngoài. Phong cách hoạt hình đơn giản, màu rõ, dễ nhìn.
- Thám tử là nhân vật riêng của game, có bản nam và nữ. Không giống nhân vật
  của bất kỳ truyện, phim hay game nào.
- Cấu trúc phải cho phép sau này thay hình tự vẽ bằng tệp ảnh.
- Giọng đọc tiếng Anh dùng giọng có sẵn của máy tính. Máy không có giọng thì
  nút nghe ẩn đi, game vẫn chơi được đầy đủ.
- Hiệu ứng âm thanh ngắn do chương trình tự tạo (bước chân, tìm thấy manh
  mối, đúng, sai). Có nút tắt tiếng.

## 9. Ràng buộc kỹ thuật

- Game nằm trong thư mục riêng `tham-tu-tieng-anh/` ở gốc kho mã, tách hẳn
  ứng dụng đang có.
- Bấm đúp `index.html` là chơi, trên Chrome, Edge, Cốc Cốc và Firefox bản
  hiện hành, ở Windows. Không cần cài đặt, không cần máy chủ, không cần mạng (riêng phần chấm bằng AI
  là tuỳ chọn và cần mạng).
  Điều này nghĩa là không được dùng thứ gì chỉ chạy khi có máy chủ.
- Không phụ thuộc thư viện tải từ mạng. Lần gọi mạng duy nhất là tới dịch vụ
  Gemini khi chấm câu tự viết.
- Màn hình máy tính từ 1280×720 trở lên; tự co giãn theo cửa sổ.
- Toàn bộ nội dung một vụ án (truyện, phòng, nhân vật, manh mối, thử thách,
  từ vựng, bài học) là dữ liệu tách khỏi bộ khung.
- *Quyết định của người thiết kế:* các vụ án sau do người biết lập trình (hoặc
  AI) viết, không phải giáo viên tự soạn. Vì vậy bản đầu không cần công cụ
  soạn vụ án hay tài liệu hướng dẫn soạn; vụ mới có bối cảnh mới thì được
  viết thêm phần vẽ riêng cho vụ đó.
- Tệp lưu có số phiên bản để bản game sau vẫn đọc được tệp lưu cũ.
- Giao diện tiếng Việt có dấu đầy đủ.

## 10. Kiểm tra

- Kiểm tra tự động phần logic: lưu và nạp lại, chấm điểm, điều kiện mở
  chương, và một bộ kiểm tra nội dung (mọi manh mối, từ vựng, thử thách được
  nhắc tới đều tồn tại; vụ án phá được từ đầu đến cuối).
- Chạy thử tự động trong trình duyệt thật: mở bằng bấm đúp (không máy chủ),
  chơi hết vụ án, tắt giữa chừng rồi mở lại đúng chỗ.
- Phần chấm bằng AI được kiểm tra với dịch vụ giả lập (đúng, sai, mất mạng,
  khoá sai); chưa thử được với khoá thật trong lúc làm.
- Rà nội dung tiếng Anh: đúng ngữ pháp, đúng nghĩa, đúng mức lớp 6.

## 11. Để người làm tự quyết

- Tên gọi cuối cùng của game, tên trường, tên nhân vật, lời thoại chi tiết.
- Cách tổ chức mã và công cụ, miễn thoả ràng buộc ở mục 9.
- Kiểu vẽ, bảng màu, bố cục phòng, cử động nhân vật.
- Số sao cụ thể cho từng việc, ngưỡng xếp hạng.
- Danh sách từ vựng và bài học chi tiết trong phạm vi mục 7.
- Có nhạc nền hay không.
