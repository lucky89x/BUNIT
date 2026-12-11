# Vẽ nhà cửa thành phố bằng ChatGPT để đưa vào game

Mỗi toà nhà trên bản đồ hiện có một **hình dựng bằng Blender**. Bạn có thể vẽ lại từng toà bằng ChatGPT cho đẹp hơn: toà nào đã có hình vẽ thì game dùng hình vẽ, toà nào chưa có thì game vẫn dùng hình Blender. Vì vậy cứ làm dần, mỗi ngày vài toà.

Claude có công cụ tự nhập ảnh (`tools/nhap-nha.py`): xoá nền (nền trong suốt, nền trắng hay nền ô cờ xám trắng đều được), cắt sát toà nhà, thu đúng cỡ ô đất, đặt đúng chỗ trên bản đồ, rồi báo nếu ảnh bị vẽ ngược chiều.

## 1. Cách làm

1. Mở **một cuộc trò chuyện mới** trong ChatGPT, dán **câu lệnh chung** ở mục 3. Đợi ChatGPT trả lời “OK”.
2. Vẽ **Nhà của em** trước. Đính kèm **ảnh mẫu** `khuon-mau/nha/home.png` rồi dán câu lệnh của nhà đó (mục 4). Vẽ lại đến khi thật ưng.
3. Các toà sau: vẫn trong **cùng cuộc trò chuyện đó**, đính kèm **2 ảnh**:
   - ảnh mẫu của toà cần vẽ (`khuon-mau/nha/<tên>.png`): để ChatGPT vẽ đúng góc nhìn và đúng hình khối;
   - ảnh **Nhà của em đã ưng**: để cả thành phố cùng một nét vẽ.

   Rồi dán câu lệnh của toà đó.
4. Tải ảnh về, **đặt tên file đúng cột “Tên file”** ở mục 4 (ví dụ `school.png`).
5. Gửi ảnh cho Claude: tải lên Google Drive, thư mục **THÁM TỬ / NHÀ**, rồi nhắn Claude *“nhập nhà”*. Claude sẽ nhập vào game và gửi lại hình chụp bản đồ để bạn xem.

Ảnh mẫu nằm trong thư mục `hinh-anh/khuon-mau/nha/` (có trên GitHub, hoặc trong gói `tai-ve/khuon-nha.zip`).

## 2. Kiểm tra ảnh trước khi gửi (quan trọng)

| Đúng | Sai — vẽ lại |
|---|---|
| **Cửa chính và biển hiệu ở mặt bên TRÁI** của toà nhà (mặt quay xuống dưới bên trái) | Cửa ở mặt bên phải: game không lật ảnh được vì chữ trên biển sẽ bị ngược |
| Góc nhìn chéo từ trên xuống, giống ảnh mẫu | Nhìn thẳng mặt tiền, hoặc nhìn từ quá cao |
| Chỉ có toà nhà, nền trong suốt hoặc trắng trơn | Có bãi cỏ, vỉa hè, đường, cây to, xe, người, mây quanh nhà |
| Góc dưới cùng của toà nhà là điểm thấp nhất của ảnh | Có bậc thềm, hàng rào kéo dài xuống dưới thấp hơn góc nhà |
| Chữ trên biển đúng tiếng Anh như câu lệnh | Chữ sai chính tả (bảo ChatGPT sửa: *“Fix the sign: it must read exactly BAKERY.”*) |
| Tỉ lệ mặt trái : mặt phải gần như ảnh mẫu | Toà nhà dài gấp đôi ảnh mẫu, hoặc hẹp hẳn đi |

Chậu hoa, ghế, hộp thư sát chân tường thì để được.

Mẹo:
- ChatGPT hay quên luật sau vài ảnh. Nếu ảnh bắt đầu sai, dán lại câu lệnh chung.
- Ảnh đẹp nhưng có nền cỏ: nhắn *“Same picture, but remove the ground, the grass and the shadow: transparent background.”*
- Ảnh bị vẽ ngược (cửa bên phải): nhắn *“Mirror the building so the entrance and the sign are on the LEFT wall; keep the sign text readable.”*
- Mỗi ngày ChatGPT chỉ cho vẽ một số ảnh: cứ làm dần, ưu tiên các nơi có vụ án trước (nhà của em, trường học, rồi các nơi Claude sẽ báo khi có vụ án mới).

## 3. Câu lệnh chung (dán đầu tiên, một lần cho cả cuộc trò chuyện)

```
I will ask you for many building pictures for a cosy 2.5D city map in a children's
English-learning detective game. The town is a small, friendly Vietnamese town.
Every picture must follow ALL these rules. Reply "OK" now and wait for my first building.

VIEW
- Isometric game view, the classic 2:1 angle (ground edges slope about 27 degrees),
  seen from above at the front, EXACTLY like the angle of the reference picture I attach.
- We see two walls: the FRONT wall on the LEFT of the picture (facing down-left) and the
  SIDE wall on the RIGHT (facing down-right), plus the roof from above.
- The main entrance, the steps and the shop sign are ALWAYS on the LEFT (front) wall.
  The right wall has windows only.
- Keep the shape, the proportions and the size of each part like the reference picture:
  the reference shows the footprint and the layout. Make it much more beautiful and detailed.

PICTURE
- One building only, centred, filling about 85% of the width. Square image.
- Transparent background (if impossible: plain pure white).
- NO ground, no grass tile, no pavement, no shadow on the ground, no trees, no people,
  no cars, no clouds, nothing around the building. Small things touching the walls are fine
  (flower pots, a bench at the door, a letter box).
- The bottom corner of the building, where the two walls meet the ground, is the lowest
  point of the picture.

STYLE
- Cute, cosy cartoon game art, like a polished mobile city-building game: clean dark-brown
  outlines, soft cel shading with gentle gradients, bright warm cheerful colours,
  rich small details (window frames, shutters, balconies, roof tiles, potted plants),
  shapes still clear when the picture is small.
- Sunlight from the upper LEFT: the left (front) wall is bright, the right wall is in soft
  shade, the roof shows light and shade.
- Vietnamese small-town feel: terracotta tiled roofs, ochre-yellow, cream and pastel walls,
  green or blue shutters, bougainvillea and potted plants, tidy and clean.
- Sign text in English, big and simple, spelled EXACTLY as I give it.
  No other text, no logos, no watermark.
```

## 4. Câu lệnh từng toà nhà

Với mỗi toà: đính kèm ảnh mẫu `khuon-mau/nha/<tên file>` (và ảnh Nhà của em đã ưng, từ toà thứ hai trở đi), rồi dán:

```
Next building. Same rules, and the same art style as the house picture I attached.
Use the other attached picture as the reference for the angle, the shape and the layout.
[DÁN MÔ TẢ CỦA TOÀ NHÀ Ở BẢNG DƯỚI]
```

“Mặt trái : mặt phải” là tỉ lệ chiều dài hai bức tường nhìn thấy; ảnh mẫu đã đúng tỉ lệ này.

### Nhà ở

| Tên file | Toà nhà | Mặt trái : phải | Mô tả (dán vào câu lệnh) |
|---|---|---|---|
| `home.png` | Nhà của em | 1 : 1 | `The young detective's own home: a cosy family house with a tall gable roof, cream walls, a blue tiled roof, a brick chimney, flower pots under the windows, a red front door with two steps, a little round yellow window under the roof, a red letter box beside the door, a small yellow flag with a magnifying-glass emblem on a pole at the right corner. No sign.` |
| `house1.png` | Nhà dân 1 | 1 : 1 | `A one-storey family house, warm yellow walls, a red tiled gable roof with a brick chimney, white window frames, a wooden door, a low white fence and two round bushes at the front. No sign.` |
| `house2.png` | Nhà dân 2 | 1 : 1 | `A one-storey cottage, pale blue walls, a slate-blue roof, a small porch with two thin columns over the door, blue shutters, pink flowers under the windows. No sign.` |
| `house3.png` | Nhà dân 3 | 1 : 1 | `An L-shaped one-storey house, peach walls, a brown tiled roof, the shorter wing coming forward on the right, a wooden door in the corner, window boxes with red flowers. No sign.` |
| `house4.png` | Nhà dân 4 | 1 : 1 | `An L-shaped house, light pink walls, a dark rose tiled roof, a wooden door, white window frames, a climbing bougainvillea with magenta flowers on the front wall. No sign.` |
| `house5.png` | Nhà dân 5 | 1 : 1 | `A two-storey Vietnamese town house with a hipped green tiled roof, butter-yellow walls, a balcony with a white railing upstairs, green shutters, a potted kumquat tree by the door. No sign.` |
| `house6.png` | Nhà dân 6 | 1 : 1 | `A two-storey house with a hipped orange tiled roof, pale green walls, a wide upstairs window with flower boxes, a dark wooden door, two potted palms. No sign.` |
| `flats1.png` | Chung cư 1 | 1 : 1 | `A small four-storey apartment block, salmon-beige walls, balconies with plants and hanging laundry on each floor, a flat roof with a water tank, a glass entrance door. No sign.` |
| `flats2.png` | Chung cư 2 | 1 : 1 | `A five-storey apartment block, light blue-grey walls, white balconies, air-conditioner boxes, a flat roof with a small garden, a glass entrance door. No sign.` |
| `office.png` | Toà văn phòng | 1 : 1 | `A slim seven-storey office tower, blue glass windows in neat rows, white frame, a flat roof with a small structure on top, a glass entrance. No sign.` |

### Cửa hàng

| Tên file | Toà nhà | Mặt trái : phải | Mô tả |
|---|---|---|---|
| `grocery.png` | Tiệm tạp hoá | 1 : 1 | `A small grocery shop, cream walls, a flat roof, a red-and-white striped awning, a big shop window, crates of fruit and vegetables and a drinks fridge by the door. Sign: GROCERY.` |
| `bakery.png` | Tiệm bánh | 1 : 1 | `A small bakery, warm yellow walls, a brown awning, bread and cakes in the window, a big bread-loaf shape on top of the sign, a chalkboard by the door. Sign: BAKERY.` |
| `bookshop.png` | Cửa hàng sách | 1 : 1 | `A two-storey bookshop, light blue walls, a blue-and-white striped awning, piles of books in the window, an open-book shape on the sign. Sign: BOOKSHOP.` |
| `cafe.png` | Quán cà phê | 1 : 1 | `A small coffee shop, wooden brown front, a dark awning, two small tables with low stools against the front wall, a coffee-cup shape on the sign. Sign: CAFE.` |
| `pharmacy.png` | Hiệu thuốc | 1 : 1 | `A small pharmacy, white and mint-green walls, a green cross light by the sign, a glass door, a green awning. Sign: PHARMACY.` |
| `flowers.png` | Tiệm hoa | 1 : 1 | `A small flower shop, pink walls, a pink awning, buckets of colourful flowers and potted plants along the front wall. Sign: FLOWERS.` |
| `toyshop.png` | Cửa hàng đồ chơi | 1 : 1 | `A two-storey toy shop, pink and yellow walls, a yellow awning, a teddy bear and toy cars in the window, colourful balloons tied by the door. Sign: TOY SHOP.` |
| `icecream.png` | Tiệm kem | 1 : 1 | `A small ice-cream shop, pastel blue walls, a pink-and-white striped awning, a giant ice-cream cone on the roof edge. Sign: ICE CREAM.` |

### Các nơi vào được

| Tên file | Toà nhà | Mặt trái : phải | Mô tả |
|---|---|---|---|
| `school.png` | Trường THCS Xứ Đông | 1,5 : 1 | `A Vietnamese lower-secondary school: a long two-storey building, ochre-yellow walls, red tiled roof, open corridors with white railings along both floors, a taller middle block with a round clock and the main door with steps, a flagpole with a red flag with a yellow star at the right. Sign: SCHOOL.` |
| `library.png` | Thư viện | 1,3 : 1 | `A two-storey town library, cream walls, a flat roof with a brown edge, tall windows, a big open-book emblem above the door, a small bench by the door. Sign: LIBRARY.` |
| `museum.png` | Bảo tàng | 1,2 : 1 | `A classical museum, light stone walls, six white columns at the front, a triangular pediment, wide steps up to a big wooden door. Sign: MUSEUM.` |
| `terminal.png` | Sân bay | 2,2 : 1 | `A small modern airport terminal, a long glass front with white frames, a gently curved blue roof, a slim white control tower at the right end. Sign: AIRPORT. No plane.` |
| `station.png` | Nhà ga | 2,1 : 1 | `A bus station: a long building with a big curved white roof with blue ribs, a glass front, a blue canopy over the doors, a bus icon next to the sign. Sign: STATION. No buses.` |
| `townhall.png` | Uỷ ban nhân dân | 1,9 : 1 | `A town hall in Vietnamese colonial style: a long two-storey ochre-yellow building, red tiled hipped roof, a taller middle part with a white portico of four columns and a gable, green shutters, trimmed bushes along the front wall, a flagpole with a red flag with a yellow star. Sign: TOWN HALL.` |
| `restaurant.png` | Nhà hàng | 1 : 1 | `A cosy Vietnamese restaurant, cream walls, a green tiled roof with curved corners, red lanterns along the front, a green awning, a menu board by the door. Sign: RESTAURANT.` |
| `bank.png` | Ngân hàng | 1 : 1 | `A small bank, white walls, a blue roof, four white columns and a triangular pediment at the front, a gold coin emblem. Sign: BANK.` |
| `post.png` | Bưu điện | 1,4 : 1 | `A one-storey post office, warm yellow walls, a flat roof with a red edge, an envelope emblem, a red post box by the door. Sign: POST OFFICE.` |
| `cinema.png` | Rạp chiếu phim | 1,3 : 1 | `A cinema, deep red walls, a cream marquee with light bulbs along it, two movie posters (simple shapes, no text) beside the doors. Sign: CINEMA.` |
| `police.png` | Công an | 1 : 1 | `A two-storey police station, pale yellow walls, a flat roof with a dark blue edge, a blue light above the door, a small sentry box at the front corner. Sign: POLICE.` |
| `culture.png` | Nhà văn hoá | 1 : 1 | `A community culture house, golden-yellow walls, a red tiled roof with a gable over the door, red lanterns, a notice board, flower pots. Sign: CULTURE HOUSE.` |
| `hospital.png` | Bệnh viện | 1,3 : 1 | `A three-storey hospital, white walls, a flat roof with light grey trim, a red cross on the front, a canopy over the entrance, an ambulance bay roof at the left. Sign: HOSPITAL.` |
| `mall.png` | Trung tâm thương mại | 1,5 : 1 | `A modern shopping mall, a two-storey glass front with white frames, a glass roof in the middle, a red awning over the doors, potted trees by the entrance. Sign: SHOPPING MALL.` |
| `stadium.png` | Sân vận động | 1 : 1 | `An oval football stadium seen from above: red, blue and white seats, a green pitch with white lines, a red running track, a white roof over the far stand, four floodlight towers. Sign over the gate at the left: STADIUM.` |
| `temple.png` | Đền Mẫu | 1 : 1 | `A small Vietnamese temple on a green hill: stone steps going up the hill on the left side, a red three-door gate at the bottom of the steps, a temple with red curved roofs and golden ridge ornaments on top, a pink blossom tree and some rocks. No text.` |
| `gazebo.png` | Nhà thuỷ tạ (công viên) | 1 : 1 | `A small hexagonal garden pavilion, red wooden columns, a red tiled roof with curved corners, a stone base. No text.` |
| `fountain.png` | Đài phun nước (quảng trường) | 1 : 1 | `A round stone fountain with two basins, sparkling blue water, water jets. No text.` |
| `carousel.png` | Vòng quay ngựa gỗ | 1 : 1 | `A colourful carousel with a blue-and-white striped top and painted wooden horses. No text.` |
| `tent.png` | Lều xiếc nhỏ | 1 : 1 | `A small round circus tent, red-and-cream stripes, a little yellow flag on top. No text.` |

Không cần vẽ: đu quay, xe cộ, cây, quầy chợ, cột đèn, ghế đá (những thứ này chuyển động hoặc nhỏ, hình Blender đã đủ dùng).

## 5. Cho người làm (Claude)

- Ảnh vẽ đặt ở `hinh-anh/thanh-pho-ve/<tên>.png`; chạy `python3 -I tools/nhap-nha.py [tên...]`. Công cụ ghi hình vào `hinh-anh/thanh-pho/` (gấp đôi cỡ để nhìn gần vẫn nét) và đánh dấu `drawn` trong `danh-sach.js`; công cụ Blender bỏ qua các tên đã có hình vẽ.
- Ảnh mẫu cho ChatGPT: `python3 -I tools/blender/thanh-pho.py --khuon [tên...]` → `hinh-anh/khuon-mau/nha/`.
- Nếu một toà vẽ bị lệch chỗ: chỉnh lề ô đất của nó trong `MARGIN` ở đầu `tools/nhap-nha.py` rồi nhập lại.
