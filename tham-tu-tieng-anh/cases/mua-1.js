// Mùa 1: "Người Gấp Hạc Giấy" — câu chuyện dài chạy xuyên qua các vụ án (dàn ý: docs/mua-1.md).
//
// Ở đây chỉ có các "tuyến truyện" (thread) hiện trên Bảng điều tra ở nhà thám tử. Mỗi vụ án tự mang
// phần của mình trong tệp data.js của nó:
//   C.after  = ['pencil']                      vụ này chỉ mở khi đã phá các vụ kia
//   C.crane  = { n: 1, word: 'SAVE' }          con hạc giấy tìm thấy trong vụ này (n: vị trí trong hàng hạc)
//   C.notes  = [{ id, thread, text }]          ghi chú ghim lên Bảng điều tra khi phá xong vụ này
//   C.links  = [['bakery', 'quach']]           sợi chỉ đỏ nối hai tuyến truyện từ vụ này trở đi
//   C.news   = { no, headline, headlineVi, by, picture, lines: [[en, vi]…], next }   số báo ra sau vụ này
// Thêm vụ mới chỉ cần thêm thư mục vụ án: tiến độ cũ của người chơi vẫn dùng được, vì mọi thứ được
// nhớ theo id. ĐỪNG đổi id của vụ án, của ghi chú hay của tuyến truyện đã phát hành.
var TT = globalThis.TT = globalThis.TT || {};

TT.season = {
  id: 'mua1',
  title: 'Người Gấp Hạc Giấy',
  paper: 'Báo Phố Bạch Đằng', paperEn: 'Bach Dang Street News',
  cranes: 6,                                  // số con hạc của cả mùa; ghép lại thành một câu
  // x, y: chỗ cái ghim của tấm thẻ trên bảng (0–100, tính theo phần trăm chiều rộng và chiều cao của bảng)
  threads: [
    { id: 'cranes', icon: '🕊', title: 'Người gấp hạc giấy', x: 50, y: 6 },
    { id: 'bakery', icon: '🥐', title: 'Tiệm bánh nhà Lan', x: 17, y: 6 },
    { id: 'quach', icon: '🏢', title: 'Công ty Quách Phát', x: 83, y: 6 },
    { id: 'phong', icon: '⚡', title: 'Phong – “thám tử” lớp 6B', x: 17, y: 55 },
    { id: 'thuha', icon: '📰', title: 'Chị Thu Hà – phóng viên', x: 50, y: 55 },
    { id: 'long', icon: '🧢', title: 'Bác Long bảo vệ', x: 83, y: 55 },
  ],
};
