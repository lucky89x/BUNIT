# Shop, wardrobe, vehicles — plan

Spec: docs/superpowers/specs/2026-12-06-cua-hang-tu-do-design.md
Constraints: offline, file://, no network; plain JS, global TT; TDD; `npm test` + `npm run e2e` green.

1. **Catalogue + save** — `js/core/shop.js`: `TT.shop = { SLOTS, items, item(id), price(id), owns(p,id),
   canBuy(p,id), speed(p) }`. `js/core/store.js`: `buy(pid,id)` (spends, adds to items, wears it),
   `wear(pid,slot,id|null)` (only owned), `upgrade` cleans `wear`, export/import keep it.
   Tests: `tests/shop.test.js` (catalogue rules, buy/wear/refuse, upgrade, export round trip).
2. **Pictures** — `tools/tach-ao.py`: per avatar the head anchors of the 15 cells (top, cx), hip line, and a
   shirt mask sheet `hinh-anh/nhan-vat/<avatar>-ao.png`; writes `hinh-anh/phu-kien/moc.js`.
   `tools/blender/phu-kien.py`: every accessory and vehicle as a 5-view sheet in `hinh-anh/phu-kien/`
   (vehicles: an `under` and an `over` column) + `hinh-anh/phu-kien/danh-sach.js` (origin, scale, seat,
   pedal points). Test: every catalogue picture listed and present (`tests/shop.test.js`).
3. **Drawing** — `js/art/wear.js`: wraps `A.char` for the detective: behind-layers, the sprite (shirt tinted
   with the mask), front-layers; `TT.wear.draw(c, look, x, y, dir, walk, time, opts)` with `opts.ride` for the
   city (board under feet; bicycle: upper body on the seat, pedalling legs drawn). Pure part
   `TT.wear.layers(dir, worn)` → ordered list of {id, view, flip, over} tested in `tests/shop.test.js`.
   City: speed × `TT.shop.speed(profile)`, the ride shown while moving; helmet reminder in the city tip.
4. **Screens** — `js/ui/shop.js`: `ui.shop.open(profile, {mode:'shop'|'wardrobe'})`: turning preview of the
   detective, tabs per slot, cards (picture, English + IPA + 🔊, Vietnamese, price), try on, buy (confirm),
   wear / take off. City panel "shop" opens it; home panel gets "👕 Tủ đồ". e2e: earn stars, buy helmet +
   bike + red shirt, wear, profile saved, ride faster on the map, wardrobe shows owned only; snapshots.
5. **Finish** — HUONG-DAN.md section, `docs/mua-1.md` note, zip rebuilt, commit, push, report with pictures.
