# Prompt ChatGPT vẽ đồ cửa hàng: 6 bộ đồ + 3 xe = 18 ảnh

Cửa hàng bán **theo bộ**: mỗi bộ là một bảng ảnh thám tử mặc sẵn bộ đó, vẽ liền vào người nên luôn khớp.
Màu áo phông thì game tự tô, không cần vẽ.

## Cách làm (mỗi ảnh một lượt chat)

1. Mở ChatGPT, **đính kèm ảnh thám tử**: `hinh-anh/nhan-vat/boy.png` (bạn trai) hoặc `girl.png` (bạn gái).
2. Dán prompt của bộ đó (ở dưới), chờ ChatGPT vẽ.
3. Tải ảnh về, đặt tên `<bạn>-<tên bộ>.png`, ví dụ `boy-winter.png`, `girl-winter.png`.
4. Gửi ảnh cho Claude (hoặc tự bỏ vào `hinh-anh/nhan-vat/bo/goc/` rồi chạy `python3 -I tools/bo-do.py`).

Mỗi prompt dùng **2 lần**: một lần với `boy.png`, một lần với `girl.png`. Không cần làm hết một lúc:
bộ nào có ảnh là bán được ngay, bộ chưa có ảnh trong cửa hàng ghi "Sắp có".

**Không lo:** nền trắng hay trong suốt đều được; ảnh to nhỏ, khoảng cách khác nhau đều được (công cụ tự
tìm 15 hình, tự căn chân, tự chỉnh cỡ cho bằng ảnh gốc).

**Nếu ChatGPT vẽ sai** (đổi mặt, đổi dáng, đổi màu áo, thiếu hàng), nhắn thêm:
`Keep the same character, the same 3 x 5 layout and the same T-shirt colour as in the attached image. Only change what I asked.`

---

## 1. `winter`: đồ mùa đông (mũ len, khăn len)
```
Redraw the attached character sheet: the SAME kid (same face, hair, body, poses in every picture),
the SAME layout of 3 columns x 5 rows, the same T-shirt in the same colour, the same trousers, shoes,
shoulder bag and magnifying glass, the same cartoon style and thick outline, plain white background.
Change only this, correctly for the angle of each row (front, three-quarter front, side, three-quarter
back, back):
- replace the brown cap with a blue knitted woolly hat with a white pom-pom;
- add a warm yellow knitted wool scarf wrapped once round the neck, one end hanging down the front,
  with a red stripe near the end.
Keep the T-shirt visible. Nothing else may change.
```

## 2. `school`: đồng phục học sinh (khăn quàng đỏ, cặp sách)
```
Redraw the attached character sheet: the SAME kid (same face, hair, cap, body, poses in every picture),
the SAME layout of 3 columns x 5 rows, the same T-shirt in the same colour, the same trousers, shoes
and magnifying glass, the same cartoon style and thick outline, plain white background.
Change only this, correctly for the angle of each row (front, three-quarter front, side, three-quarter
back, back):
- add a red Young Pioneer neckerchief: a red triangle scarf round the neck, tied in a neat knot at the
  front with two short ends, the triangle hanging down the back;
- replace the shoulder bag with a red school backpack with a yellow front pocket, worn on the back with
  two dark shoulder straps (from the front only the straps show).
Keep the T-shirt visible. Nothing else may change.
```

## 3. `scientist`: nhà khoa học (kính tròn, nơ đỏ)
```
Redraw the attached character sheet: the SAME kid (same face, hair, cap, body, poses in every picture),
the SAME layout of 3 columns x 5 rows, the same T-shirt in the same colour, the same trousers, shoes,
shoulder bag and magnifying glass, the same cartoon style and thick outline, plain white background.
Change only this, correctly for the angle of each row (front, three-quarter front, side, three-quarter
back, back):
- add round glasses with a thin brown frame and clear lenses;
- add a small red bow tie at the collar.
Keep the T-shirt visible. Nothing else may change.
```

## 4. `superhero`: siêu thám tử (áo choàng tím, huy chương vàng)
```
Redraw the attached character sheet: the SAME kid (same face, hair, cap, body, poses in every picture),
the SAME layout of 3 columns x 5 rows, the same T-shirt in the same colour, the same trousers, shoes,
shoulder bag and magnifying glass, the same cartoon style and thick outline, plain white background.
Change only this, correctly for the angle of each row (front, three-quarter front, side, three-quarter
back, back):
- add a short purple cape with a red lining, fastened at the neck with a gold button, reaching the
  knees, hanging behind the kid (from the back it covers the back);
- add a gold medal with a star, on a blue ribbon round the neck, resting on the chest.
Keep the T-shirt visible from the front. Nothing else may change.
```

## 5. `summer`: đồ mùa hè (kính râm, nón lá)
```
Redraw the attached character sheet: the SAME kid (same face, hair, body, poses in every picture),
the SAME layout of 3 columns x 5 rows, the same T-shirt in the same colour, the same trousers, shoes,
shoulder bag and magnifying glass, the same cartoon style and thick outline, plain white background.
Change only this, correctly for the angle of each row (front, three-quarter front, side, three-quarter
back, back):
- replace the brown cap with a Vietnamese conical hat (non la) of pale straw, with a red chin strap;
- add cool black sunglasses with dark lenses and a small white shine.
Keep the T-shirt visible. Nothing else may change.
```

## 6. `angel`: thiên thần (đôi cánh, vương miện nhỏ)
```
Redraw the attached character sheet: the SAME kid (same face, hair, body, poses in every picture),
the SAME layout of 3 columns x 5 rows, the same T-shirt in the same colour, the same trousers, shoes,
shoulder bag and magnifying glass, the same cartoon style and thick outline, plain white background.
Change only this, correctly for the angle of each row (front, three-quarter front, side, three-quarter
back, back):
- replace the brown cap with a small gold crown with red, blue and green jewels, on the hair;
- add a pair of small white feathered wings on the back, tips pointing up and out, pale blue feather
  edges (from the front they show on both sides behind the kid; from the back they cover the back).
Keep the wings small so each picture stays apart from the next. Nothing else may change.
```

---

## 7. `skateboard`: ván trượt
```
Redraw the attached character sheet with the SAME kid (same face, hair, T-shirt in the same colour,
trousers, shoes, cartoon style and thick outline) and the SAME layout: 3 columns x 5 rows, plain white
background. Replace the brown cap with a red kids' bicycle helmet with white stripes. Put away the
magnifying glass (the shoulder bag may stay).
Now the kid is riding a green skateboard with yellow wheels. Each row is one direction, like the sheet:
1. coming towards us   2. three-quarters towards OUR right   3. side view, going to OUR right
4. three-quarters away, up and to OUR right   5. going away from us
The 3 pictures in a row are 3 moments of riding: standing on the board, knees a little bent, arms out
for balance, a little different in each picture.
Keep the kid and the skateboard the same size in every picture, the wheels at the bottom of each picture.
```

## 8. `scooter`: xe trượt scooter
```
Redraw the attached character sheet with the SAME kid (same face, hair, T-shirt in the same colour,
trousers, shoes, cartoon style and thick outline) and the SAME layout: 3 columns x 5 rows, plain white
background. Replace the brown cap with a red kids' bicycle helmet with white stripes. Put away the
magnifying glass (the shoulder bag may stay).
Now the kid is riding a blue kick scooter with a silver handlebar. Each row is one direction, like the
sheet:
1. coming towards us   2. three-quarters towards OUR right   3. side view, going to OUR right
4. three-quarters away, up and to OUR right   5. going away from us
The 3 pictures in a row are 3 moments of riding: both hands on the handlebar, one foot on the deck, the
other foot pushing the ground at three different moments.
Keep the kid and the scooter the same size in every picture, the wheels at the bottom of each picture.
```

## 9. `bicycle`: xe đạp
```
Redraw the attached character sheet with the SAME kid (same face, hair, T-shirt in the same colour,
trousers, shoes, cartoon style and thick outline) and the SAME layout: 3 columns x 5 rows, plain white
background. Replace the brown cap with a red kids' bicycle helmet with white stripes. Put away the
magnifying glass (the shoulder bag may stay).
Now the kid is riding a blue kids' bicycle with a wicker basket at the front, like Vietnamese children
ride to school. Each row is one direction, like the sheet:
1. coming towards us   2. three-quarters towards OUR right   3. side view, going to OUR right
4. three-quarters away, up and to OUR right   5. going away from us
The 3 pictures in a row are 3 moments of riding: sitting on the seat, hands on the handlebar, legs
pedalling, the pedals at three different positions.
Keep the kid and the bicycle the same size in every picture, the wheels at the bottom of each picture.
```
