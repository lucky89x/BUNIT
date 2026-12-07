# Vẽ nhân vật và đồ vật bằng ChatGPT để đưa vào game

Game đọc được ảnh vẽ ngoài. Ảnh nào đã có thì game dùng ảnh đó, ảnh nào chưa có thì game vẫn tự vẽ như cũ. Vì vậy có thể làm dần từng nhân vật một.

**Cách làm nhanh nhất:** bạn vẽ bằng ChatGPT rồi gửi ảnh cho Claude. Claude sẽ cắt ảnh thành từng khung, xoá nền, căn chân nhân vật cho thẳng hàng, thu nhỏ đúng cỡ và khai báo vào game. Ảnh ChatGPT vẽ hơi lệch ô hay nền chưa trong suốt cũng không sao.

## 1. Cần những ảnh gì

| Loại | Cần vẽ | Ghi chú |
|---|---|---|
| **Nhân vật đi lại** | 1 bảng 3 cột × 5 hàng (15 tư thế) | Xem `khuon-mau/khuon-nhan-vat-co-chu.png`. Chỉ cần vẽ hướng **quay phải**, game tự lật ảnh cho hướng trái → đủ 8 hướng. Khó quá thì vẽ 3 hàng (thẳng, nghiêng, quay lưng). |
| **Chân dung** | 1 hàng 5 khuôn mặt | Xem `khuon-mau/khuon-chan-dung-co-chu.png`: bình thường, vui, lo lắng, ngạc nhiên, buồn. Một mặt thôi cũng được. |
| **Đồ vật** | Mỗi đồ vật 1 ảnh riêng | Danh sách ở mục 5. |

Có 9 nhân vật: thám tử nam, thám tử nữ, cô Mai, bác Long, cô Hoa, Minh, Phong, Lan, Nam.

## 2. Mẹo để ChatGPT vẽ đẹp và đồng đều

1. **Đính kèm ảnh khuôn mẫu** `khuon-mau/khuon-nhan-vat.png` (bản không có chữ) khi yêu cầu vẽ bảng tư thế, để ChatGPT hiểu bố cục.
2. **Vẽ nhân vật đầu tiên cho thật ưng** (thường là thám tử). Với các nhân vật sau, đính kèm ảnh đã ưng và viết: *“Same art style as the attached image.”* để cả game cùng một nét vẽ.
3. Nếu ChatGPT vẽ bảng 15 ô bị lộn xộn: **tách ra từng hàng**, mỗi lần 1 hàng (3 tư thế), đính kèm hình nhân vật đã vẽ và ghi *“Same character as the attached image.”*
4. Yêu cầu **nền trong suốt** (transparent background). Nếu không được thì nền trắng trơn cũng được.
5. Không yêu cầu vẽ theo nhân vật có sẵn (Conan, Doraemon…): game cần nhân vật riêng.
6. Câu lệnh tiếng Anh dưới đây cho kết quả ổn định hơn; cứ sao chép nguyên văn, chỉ thay phần mô tả nhân vật.

## 3. Câu lệnh mẫu: bảng tư thế đi lại

Đính kèm `khuon-mau/khuon-nhan-vat.png`, rồi dán:

```
Create a sprite sheet for a 2D educational detective game for Vietnamese students.
Lay it out exactly like the attached template: 3 columns x 5 rows, all cells the same size,
the character centred in every cell, feet at the bottom of the cell, same size in every cell.

Columns: 1) standing still, relaxed natural pose  2) walking, LEFT foot forward
3) walking, RIGHT foot forward. Arms swing opposite to the legs, hands clearly visible.
Rows: 1) facing the viewer  2) three-quarter view facing front-right
3) side view facing right  4) three-quarter back view facing up-right  5) back view.
Camera slightly above (cozy top-down RPG angle).

Style: cute chibi cartoon, about 3 heads tall, clean dark-brown outlines, soft cel shading,
bright friendly colours, arms and legs clearly separated, lively not stiff.
Transparent background. No text, no labels, no grid lines, no ground shadow.

Character: [DÁN MÔ TẢ NHÂN VẬT Ở MỤC 6]
```

## 4. Câu lệnh mẫu: chân dung

Đính kèm `khuon-mau/khuon-chan-dung.png` và ảnh nhân vật đã vẽ, rồi dán:

```
Same character and same art style as the attached character image.
Draw 5 head-and-shoulders portraits side by side in one row, equal square cells,
same framing, facing the viewer:
1) neutral  2) happy, big smile  3) worried, eyebrows raised, small frown, a sweat drop
4) surprised, wide eyes, open mouth  5) sad.
Plain light blue background (#dfe8f5). No text.
```

## 5. Câu lệnh mẫu: đồ vật

```
A single game object for a cute 2D school detective game: [TÊN ĐỒ VẬT].
Three-quarter top-down view (camera looking down at about 45 degrees, front side visible),
same cute cartoon style with clean dark-brown outlines and soft shading.
Isolated on a transparent background, no floor, no shadow, no text.
```

Mỗi lần vẽ một đồ vật. Thứ tự nên làm (dùng nhiều nhất trước):

| Tên trong game | Đồ vật | Cách ghi vào câu lệnh |
|---|---|---|
| desk | Bàn học sinh (8 cái) | a wooden school desk for one student with an open notebook and a pencil |
| plant | Chậu cây (7 cái) | a potted green plant in a terracotta pot |
| window | Cửa sổ (8 cái) | a classroom window with a light wooden frame and blue sky (front view) |
| bench | Ghế dài (5 cái) | a long wooden bench |
| shelf | Giá sách thư viện | a tall wooden bookshelf full of colourful books |
| table | Bàn đọc sách | a wooden library reading table |
| tree | Cây xanh sân trường | a round leafy tree with a brown trunk |
| cabinet | Tủ cúp kính | a glass trophy display cabinet, door open, empty stand inside, small gold label |
| cups | Kệ cúp | a narrow tall shelf with silver and bronze trophies |
| lockers | Tủ đồ | a row of blue metal school lockers |
| tdesk | Bàn giáo viên | a teacher's wooden desk with books and an apple |
| cshelf | Kệ lớp | a small classroom cupboard with books and a camera |
| counter | Quầy thư viện | a library counter with a computer |
| easel | Giá vẽ | an artist's easel with a landscape painting |
| arttable | Bàn mỹ thuật | an art table with paper, brushes and a gold paint tube |
| paints | Kệ màu | a shelf with paint pots and brushes |
| box | Thùng đồ cũ | a cardboard box labelled OLD CLOTHES |
| sink | Bồn rửa | a small white sink with taps |
| stool | Ghế đẩu | a round wooden stool |
| gdesk | Bàn bảo vệ | a grey security desk with a small CCTV monitor and a cup |
| chair | Ghế | a blue office chair |
| bed | Giường | a single bed with a blue blanket |
| kettle | Ấm nước | a small table with a red kettle and a cup |
| rack | Giá bóng | a metal rack with basketballs and footballs |
| hoop | Cột bóng rổ | a basketball hoop on a pole |
| goal | Khung thành | a small white football goal with a net |
| flag | Cột cờ | a flagpole with a red flag with a yellow star |
| bush | Bụi cây | a low green bush with small flowers |

Sàn, tường và cửa ra vào vẫn do game tự vẽ.

## 6. Mô tả từng nhân vật (dán vào chỗ [DÁN MÔ TẢ NHÂN VẬT])

**Câu lệnh đầy đủ, dán thẳng cho từng nhân vật mới (bà Hạnh, anh Tuấn, chị Thu Hà, mèo Mướp): xem `CAU-LENH-NHAN-VAT.md`.**

| Tên trong game | Nhân vật | Mô tả tiếng Anh |
|---|---|---|
| boy | Thám tử nam | a 12-year-old Vietnamese boy detective, short dark-brown hair, brown detective cap with a short peak, orange T-shirt, brown leather strap across the chest, holds a magnifying glass, dark blue trousers, dark trainers |
| girl | Thám tử nữ | a 12-year-old Vietnamese girl detective, dark-brown bob haircut, brown detective cap with a short peak, teal T-shirt, brown leather strap across the chest, holds a magnifying glass, purple-grey trousers, dark trainers |
| mai | Cô Mai | a young Vietnamese female English teacher, long straight black hair, purple blouse, dark trousers, kind smile |
| long | Bác Long | an older Vietnamese male school guard, tanned skin, grey hair and grey moustache, navy guard cap with a gold badge, light blue uniform shirt, navy trousers |
| hoa | Cô Hoa | a Vietnamese female librarian, dark hair in a bun, round glasses, green cardigan, brown trousers |
| minh | Minh | a tall sporty 12-year-old Vietnamese boy, spiky black hair, red sports T-shirt, black trousers, big trainers |
| phong | Phong | a cheerful 12-year-old Vietnamese boy, short brown hair, white sports headband, yellow football shirt, navy trousers |
| lan | Lan | a small 12-year-old Vietnamese girl, black ponytail with a pink hair tie, pink T-shirt under a cream art apron with paint spots, blue backpack, blue-grey trousers, **sandals** |
| nam | Nam | a small quiet 12-year-old Vietnamese boy, short black hair, glasses, white shirt, blue backpack, dark trousers, **small blue trainers** |
| hanh | Bà Hạnh (bà nội Lan) | a kind Vietnamese grandmother about 70 years old, grey hair in a low bun, round glasses, dark plum traditional “áo bà ba” blouse, dark brown trousers, soft slippers, warm gentle smile |
| tuan | Anh Tuấn (anh họ Lan) | a tall thin 15-year-old Vietnamese boy, short black hair, green T-shirt under a cream baker's apron dusted with flour, navy trousers, white trainers, friendly but a little shy |
| thuha | Chị Thu Hà (phóng viên) | a cheerful young Vietnamese woman reporter about 24 years old, brown bob haircut, orange shirt, a camera hanging from a strap around her neck, small notebook in one hand, blue-grey trousers, white trainers |
| muop | Mèo Mướp | a chubby orange tabby cat with darker orange stripes, cream-white chest and paws, green eyes, pink nose |

Riêng **mèo Mướp** không cần bảng tư thế đi lại. Chỉ cần 2 ảnh: (1) một ảnh con mèo **nằm cuộn tròn ngủ**, nhìn hơi từ trên xuống, nền trong suốt (game dùng như một đồ vật, tên `cat`); (2) một hàng 5 khuôn mặt mèo theo mục 4 (bình thường, vui, lo, ngạc nhiên, buồn).

Giữ đúng các chi tiết in đậm: chúng là manh mối trong vụ án (Lan đi dép xăng đan, Nam đi giày thể thao màu xanh).

## 7. Gửi ảnh cho Claude

Gửi ảnh gốc ChatGPT vẽ (định dạng PNG), ghi rõ là ảnh của nhân vật / đồ vật nào. Claude sẽ xử lý và trả lại game đã có ảnh mới. Cách nhanh nhất: để hết ảnh vào một thư mục Google Drive rồi gửi đường dẫn thư mục.

Một ảnh có thể chứa nhiều đồ vật xếp thành hàng (ví dụ 5 đồ vật cạnh nhau trên nền trong suốt); chân dung có thể là 1 hàng 5 mặt, hoặc một bảng gồm nhiều nhân vật.

## 8. Công cụ cắt ảnh (cho người tự làm)

`tools/cat-anh.py` cắt ảnh gốc thành đúng dạng game cần: xoá quầng sáng mờ quanh hình, cắt từng tư thế, căn chân nhân vật xuống đáy ô và đặt đầu vào giữa ô, cắt từng khuôn mặt thành ô vuông, tách từng đồ vật. Cách chạy (cần Python có Pillow, numpy, scipy):

```
python3 tools/cat-anh.py <thư mục chứa ảnh gốc>
```

Tên ảnh gốc và ảnh đó là của ai / đồ vật nào được ghi ở đầu tệp công cụ (mục `PEOPLE`, `PORTRAITS`, `PROPS`). Thêm nhân vật mới: thêm một dòng vào đó, chạy lại, rồi khai báo trong `danh-sach.js`.

Nếu muốn tự đưa ảnh vào mà không dùng công cụ: đặt ảnh vào thư mục `nhan-vat`, `chan-dung` hoặc `do-vat` rồi khai báo trong `danh-sach.js` (có hướng dẫn ngay trong tệp đó). Ảnh nhân vật phải được cắt sẵn thành các ô bằng nhau, nền trong suốt, chân nhân vật chạm đáy ô.

## 9. Ảnh đang dùng trong vụ án 1

- **Đủ 9 nhân vật** (bảng 15 tư thế) và **9 chân dung**, mỗi chân dung 5 nét mặt. Nét mặt đổi theo câu nói, cả với thám tử.
- **24 đồ vật** cắt từ ảnh ChatGPT và **6 đồ vật dựng bằng Blender**: cây, bụi cây, cột cờ, cột bóng rổ, khung thành, giá bóng.
- Còn do game tự vẽ: bảng đen, bảng tin, bảng chìa khoá, tờ thông báo, ảnh các đội, thảm, băng rôn, đệm tập, vũng nước, quả bóng, lối đi. Phần lớn là đồ nằm phẳng trên sàn hoặc dán trên tường.
- `do-vat/rope.png` (cột dây chắn) đã cắt sẵn nhưng chưa dùng: dây chắn trong phòng truyền thống nằm phẳng trên sàn, người chơi đi qua được.

## 10. Đồ vật dựng bằng Blender

Quy ước: **nhân vật** vẽ bằng ChatGPT (theo mục 3, 4, 6), **đồ vật** dựng bằng Blender.

`tools/blender/do-vat.py` dựng từng đồ vật từ các khối đơn giản (hộp, trụ, cầu…), tô kiểu hoạt hình 3 sắc độ, viền nâu đậm, nhìn từ phía trước và từ trên xuống 40° giống góc nhìn của các phòng, rồi xuất ảnh vào `do-vat/`. Mỗi đồ vật là một hàm trong tệp đó; thêm đồ mới thì viết thêm một hàm, thêm vào `BUILD`, chạy lại và khai báo trong `danh-sach.js`.

```
pip install bpy pillow numpy
python3 tools/blender/do-vat.py            (dựng lại tất cả)
python3 tools/blender/do-vat.py tree flag  (chỉ dựng cây và cột cờ)
```

Không cần mở Blender: gói `bpy` chính là Blender chạy ngầm trong Python, không có cửa sổ.

### Đồ trong cửa hàng (bộ đồ và xe, vẽ bằng ChatGPT)

Cửa hàng bán **theo bộ**: mỗi bộ đồ (và mỗi xe) là **một bảng ảnh thám tử mặc sẵn bộ đó** (3 cột × 5 hàng như `boy.png`), nên đồ luôn khớp với người. Có 6 bộ và 3 xe, mỗi món 2 ảnh (bạn trai, bạn gái): **18 ảnh**. Prompt dán sẵn cho từng món: **`hinh-anh/PROMPT-CUA-HANG.md`**.

Ảnh ChatGPT đặt tên `<bạn>-<tên>.png` (ví dụ `girl-winter.png`), bỏ vào `nhan-vat/bo/goc/`, rồi chạy:

```
python3 tools/bo-do.py
```

Lệnh này tự xoá nền trắng, tìm 15 hình, căn chân và chỉnh cỡ cho bằng ảnh gốc, tách vùng áo (để đổi màu áo phông), rồi ghi vào `nhan-vat/bo/`. Ảnh nào trong game trông to hoặc nhỏ quá thì ghi vào `nhan-vat/bo/goc/chinh.json`, ví dụ `{"girl-bicycle": {"scale": 1.1}}`, rồi chạy lại.

Màu áo phông của ảnh gốc do `tools/tach-ao.py` tách. **Nếu vẽ lại `boy.png` hoặc `girl.png`, hãy chạy lại `python3 tools/tach-ao.py`.**

## 11. Hình cho vụ “Chiếc vòng trong phòng khoá kín” (nhà Lan)

- **Nhân vật mới** cần vẽ: `hanh`, `tuan`, `thuha` (bảng tư thế + chân dung) và `muop` (xem mục 6). Khi chưa có ảnh, game tự vẽ tạm.
- **Đồ đạc trong nhà** hiện do game tự vẽ. Muốn thay bằng ảnh đẹp hơn thì vẽ theo mục 5 rồi gửi, ghi đúng tên:
  `sofa` (ghế sofa đỏ), `lamp` (đèn cây), `drawers` (tủ ngăn kéo), `wardrobe` (tủ quần áo), `cupboard` (tủ bếp cửa kính có cốc),
  `fridge` (tủ lạnh), `kcounter` (bệ bếp), `ktable` (bàn bếp có rổ bánh mì), `vasetable` (bàn nhỏ có lọ hoa xanh),
  `cat` (mèo Mướp nằm ngủ), `bowl` (bát ăn của mèo), `flour` (túi bột mì đổ, có dấu chân mèo).
- Cửa sổ có song sắt và con hạc giấy trên bậu cửa là **manh mối**, giữ nguyên hình game vẽ.
