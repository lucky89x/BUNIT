// Danh sách hình vẽ ngoài (ví dụ vẽ bằng ChatGPT) mà game dùng thay cho hình vẽ sẵn.
// Hình nào không có trong danh sách thì game vẫn tự vẽ như cũ.
// Ảnh gốc được cắt bằng công cụ tools/cat-anh.py (xem hinh-anh/HUONG-DAN-VE.md, mục 7).
//
// people    (nhân vật):  tên: { file: 'hinh-anh/nhan-vat/mai.png', rows: 5, height: 108 }
//                        rows: 5 (trước, chéo trước, ngang, chéo sau, sau) hoặc 3 (trước, ngang, sau)
//                        height: chiều cao ô hình trong game, tính bằng điểm ảnh (học sinh ~100, người lớn ~112)
// portraits (chân dung): tên: 'hinh-anh/chan-dung/mai.png'   (1 mặt, hoặc 5 mặt xếp ngang)
// props     (đồ vật):    loại: { file: 'hinh-anh/do-vat/desk.png', ... } với các tuỳ chọn:
//                        scale: to hơn / nhỏ hơn (1 = rộng bằng chỗ của nó)   maxh: cao tối đa (số ô)
//                        repeat: true  đặt nhiều cái cạnh nhau cho đủ chỗ dài (tủ đồ, ghế dài, cửa sổ)
//                        stack: true   chỗ nằm dọc tường bên thì đặt nối tiếp nhau
//                        drop: dịch xuống bao nhiêu điểm ảnh      fit: 'rect' trải kín chỗ (đồ nằm phẳng)
//
// Tên nhân vật: boy, girl (thám tử), mai, long, hoa, minh, phong, lan, nam.
// Chưa có ảnh (game đang vẽ tạm): hanh (bà Hạnh), tuan (anh Tuấn), thuha (chị Thu Hà), muop (mèo Mướp: chỉ cần chân dung;
// con mèo nằm ngủ trong phòng là đồ vật `cat`). Xem hinh-anh/HUONG-DAN-VE.md, mục 6 và 11.
TT.pics.list({
  people: {
    boy: { file: 'hinh-anh/nhan-vat/boy.png', height: 102 },
    girl: { file: 'hinh-anh/nhan-vat/girl.png', height: 102 },
    mai: { file: 'hinh-anh/nhan-vat/mai.png', height: 114 },
    long: { file: 'hinh-anh/nhan-vat/long.png', height: 116 },
    hoa: { file: 'hinh-anh/nhan-vat/hoa.png', height: 110 },
    minh: { file: 'hinh-anh/nhan-vat/minh.png', height: 108 },
    phong: { file: 'hinh-anh/nhan-vat/phong.png', height: 102 },
    lan: { file: 'hinh-anh/nhan-vat/lan.png', height: 96 },      // thấp: manh mối trong vụ án
    nam: { file: 'hinh-anh/nhan-vat/nam.png', height: 96 },
  },
  portraits: {
    boy: 'hinh-anh/chan-dung/boy.png', girl: 'hinh-anh/chan-dung/girl.png',
    mai: 'hinh-anh/chan-dung/mai.png', long: 'hinh-anh/chan-dung/long.png', hoa: 'hinh-anh/chan-dung/hoa.png',
    minh: 'hinh-anh/chan-dung/minh.png', phong: 'hinh-anh/chan-dung/phong.png',
    lan: 'hinh-anh/chan-dung/lan.png', nam: 'hinh-anh/chan-dung/nam.png',
  },
  props: {
    desk: { file: 'hinh-anh/do-vat/desk.png', scale: 0.9 },
    tdesk: { file: 'hinh-anh/do-vat/tdesk.png', scale: 0.8 },
    cshelf: { file: 'hinh-anh/do-vat/cshelf.png', scale: 1.4 },
    plant: { file: 'hinh-anh/do-vat/plant.png', scale: 1.3, maxh: 1.6 },
    window: { file: 'hinh-anh/do-vat/window.png', maxh: 0.9, repeat: true, drop: 6 },
    bench: { file: 'hinh-anh/do-vat/bench.png', maxh: 1.3, repeat: true },
    lockers: { file: 'hinh-anh/do-vat/lockers.png', maxh: 2, repeat: true },
    shelf: { file: 'hinh-anh/do-vat/shelf.png', maxh: 2, repeat: true, stack: true },
    table: { file: 'hinh-anh/do-vat/table.png', maxh: 2 },
    phototable: { file: 'hinh-anh/do-vat/phototable.png', maxh: 2 },
    counter: { file: 'hinh-anh/do-vat/counter.png', maxh: 1.9 },
    cabinet: { file: 'hinh-anh/do-vat/cabinet.png', maxh: 2.1 },
    cups: { file: 'hinh-anh/do-vat/cups.png', scale: 1.2, maxh: 3 },
    easel: { file: 'hinh-anh/do-vat/easel.png', scale: 1.1 },
    arttable: { file: 'hinh-anh/do-vat/arttable.png', maxh: 2 },
    paints: { file: 'hinh-anh/do-vat/paints.png', maxh: 2.1, repeat: true },
    box: { file: 'hinh-anh/do-vat/box.png' },
    sink: { file: 'hinh-anh/do-vat/sink.png', scale: 1.6, maxh: 2 },
    stool: { file: 'hinh-anh/do-vat/stool.png', scale: 1.3 },
    gdesk: { file: 'hinh-anh/do-vat/gdesk.png', maxh: 2 },
    chair: { file: 'hinh-anh/do-vat/chair.png', scale: 1.3 },
    bed: { file: 'hinh-anh/do-vat/bed.png', maxh: 2.6 },
    kettle: { file: 'hinh-anh/do-vat/kettle.png', scale: 1.4 },
    // Dựng bằng Blender (tools/blender/do-vat.py)
    tree: { file: 'hinh-anh/do-vat/tree.png', scale: 1.4 },
    bush: { file: 'hinh-anh/do-vat/bush.png', scale: 1.3 },
    flag: { file: 'hinh-anh/do-vat/flag.png', scale: 2.4, maxh: 2.6 },
    hoop: { file: 'hinh-anh/do-vat/hoop.png', scale: 1.6, maxh: 3.2 },
    goal: { file: 'hinh-anh/do-vat/goal.png' },
    rack: { file: 'hinh-anh/do-vat/rack.png' },
  },
});
