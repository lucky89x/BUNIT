// Danh sách hình vẽ ngoài (ví dụ vẽ bằng ChatGPT) mà game dùng thay cho hình vẽ sẵn.
// Hình nào không có trong danh sách thì game vẫn tự vẽ như cũ.
//
// people    (nhân vật):  tên nhân vật: { file: 'hinh-anh/nhan-vat/mai.png', rows: 5, height: 108 }
//                        rows: 5 (trước, chéo trước, ngang, chéo sau, sau) hoặc 3 (trước, ngang, sau)
//                        height: chiều cao nhân vật trong game, tính bằng điểm ảnh (học sinh ~96, người lớn ~108)
// portraits (chân dung): tên nhân vật: 'hinh-anh/chan-dung/mai.png'   (1 mặt, hoặc 5 mặt xếp ngang)
// props     (đồ vật):    loại đồ vật: { file: 'hinh-anh/do-vat/desk.png' }   thêm fit: 'rect' cho đồ nằm phẳng (thảm, giấy dán tường)
//
// Tên nhân vật: boy, girl (thám tử), mai, long, hoa, minh, phong, lan, nam.
TT.pics.list({
  people: {
  },
  portraits: {
  },
  props: {
  },
});
