# Prompt ChatGPT vẽ đồ cửa hàng (vẽ liền vào nhân vật)

Mỗi món đồ được vẽ **liền vào bảng ảnh thám tử**: ChatGPT vẽ lại đúng bảng `boy.png` / `girl.png`
(3 cột × 5 hàng), chỉ thêm món đồ vào người. Khi mua và mặc, game **thay cả bảng ảnh** thám tử bằng
bảng đó, nên món đồ luôn khớp với người ở mọi hướng và mọi bước đi.

- Mỗi lúc thám tử mặc **một bộ** (một bảng ảnh). Màu áo phông vẫn đổi được trên mọi bộ.
- Mỗi món cần **2 ảnh**: đính kèm `hinh-anh/nhan-vat/boy.png` thì lưu `boy-<tên>.png`,
  đính kèm `girl.png` thì lưu `girl-<tên>.png`. Mỗi ảnh một lượt chat.
- Không cần làm hết: món nào có đủ 2 ảnh là đưa vào cửa hàng được.
- Nếu ChatGPT đổi mặt, đổi dáng hay đổi bố cục thì nhắn:
  `Keep everything exactly as in the attached image. Only add the item.`

---

## A. Đồ đeo trên người (một mẫu cho tất cả)

```
Redraw the attached character sheet EXACTLY: same layout (3 columns x 5 rows, evenly spaced),
same proportions, same poses in every cell, same face, hair, cap, clothes, colours and outline,
transparent background.
ONLY ADD: [ITEM].
Draw it correctly for the angle of each row (front, three-quarter front, side, three-quarter back,
back), fitted naturally to the body: parts hidden behind the body stay hidden, parts in front cover
the body. Nothing else may change. Do not move, resize or restyle the character.
```

Thay `[ITEM]` bằng (tên tệp ở đầu dòng):

| Tên | Món | Thay `[ITEM]` bằng |
|---|---|---|
| `sunglasses` | kính râm | `cool black sunglasses with dark lenses and a small white shine` |
| `glasses` | kính tròn | `round glasses with a thin brown frame and clear lenses` |
| `redscarf` | khăn quàng đỏ | `a red Young Pioneer neckerchief: a red triangle scarf round the neck, tied in a neat knot at the front, two short ends hanging down, the triangle hanging down the back` |
| `scarf` | khăn len | `a warm yellow knitted wool scarf wrapped once round the neck, one end hanging down the front with a red stripe` |
| `bowtie` | nơ đeo cổ | `a small red bow tie at the collar` |
| `medal` | huy chương vàng | `a gold medal with a star, on a blue ribbon round the neck, resting on the chest` |
| `cape` | áo choàng thám tử | `a short purple detective cape with a red lining, fastened at the neck with a gold button, reaching the knees` |
| `backpack` | cặp sách | `a red school backpack with a yellow front pocket, worn on the back with two dark shoulder straps` |
| `wings` | đôi cánh | `a pair of small white feathered angel wings on the back, tips pointing up and out, pale blue feather edges` |

## B. Mũ (thay mũ nâu, không chồng lên)

```
Redraw the attached character sheet EXACTLY: same layout (3 columns x 5 rows, evenly spaced),
same proportions, same poses in every cell, same face, hair, clothes, colours and outline,
transparent background.
Change ONLY the hat: replace the brown cap with [HAT] in every picture, seen from the right angle
in each row. Nothing else may change. Do not move, resize or restyle the character.
```

| Tên | Món | Thay `[HAT]` bằng |
|---|---|---|
| `helmet` | mũ bảo hiểm | `a red kids' bicycle helmet with white stripes and a black visor` |
| `conical` | nón lá | `a Vietnamese conical hat (non la) of pale straw with a red chin strap` |
| `beanie` | mũ len | `a blue knitted woolly hat with a white pom-pom` |
| `crown` | vương miện | `a small gold crown with red, blue and green jewels` |

## C. Xe (vẽ thám tử đang đi xe)

```
Redraw the attached character sheet with the SAME character (same face, hair, cap, clothes, colours,
outline) and the SAME layout: 3 columns x 5 rows, evenly spaced, same proportions, transparent
background. Now the kid is riding [RIDE].
Each row is one direction, exactly like the sheet:
1. coming towards us   2. three-quarters towards OUR right   3. side view, going to OUR right
4. three-quarters away, up and to OUR right   5. going away from us
The 3 pictures in a row are 3 moments of riding: [MOTION]
Keep the kid and the [RIDE] the same size in every picture, the wheels at the same height in a row.
```

| Tên | Xe | `[RIDE]` | `[MOTION]` |
|---|---|---|---|
| `skateboard` | ván trượt | `a green skateboard with yellow wheels` | `standing on the board, knees a little bent, arms out for balance, moving slightly differently in each picture.` |
| `scooter` | xe trượt scooter | `a blue kick scooter with a silver handlebar` | `both hands on the handlebar, one foot on the deck, the other foot pushing the ground at three different moments.` |
| `bicycle` | xe đạp | `a blue kids' bicycle with a wicker basket at the front, like Vietnamese children ride to school` | `sitting on the seat, hands on the handlebar, legs pedalling, the pedals at three different positions.` |

Lúc đi xe trên bản đồ, thám tử hiện đúng bảng ảnh đi xe này (với bộ quần áo gốc).
