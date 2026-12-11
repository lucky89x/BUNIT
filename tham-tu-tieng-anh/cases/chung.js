// The people who live in the detective's city and come back in case after case: how they look.
// One look object per person, shared by every case, so a picture drawn for a person (hinh-anh/danh-sach.js)
// is used wherever that person appears. look: colours and features for the walking figure and the portrait.
var TT = globalThis.TT = globalThis.TT || {};
TT.cast = {
  detectives: {
    boy: { sex: 'm', skin: '#eebf94', hair: '#2a1c14', style: 'short', shirt: '#e8833a', pants: '#3a4660', hat: '#7a5a3a', detective: true },
    girl: { sex: 'f', skin: '#f3cba4', hair: '#3a2418', style: 'bob', shirt: '#2f9e8f', pants: '#4a3f63', hat: '#7a5a3a', detective: true },
  },
  looks: {
    mai: { sex: 'f', skin: '#f2c9a0', hair: '#2b1d16', style: 'long', shirt: '#8e5bb5', pants: '#3d3554', adult: true },
    long: { sex: 'm', skin: '#d9a877', hair: '#8b8d93', style: 'cap', hat: '#2f4a7a', shirt: '#4a6fa5', pants: '#2c3550', adult: true, moustache: true },
    hoa: { sex: 'f', skin: '#f0c59b', hair: '#3a2a22', style: 'bun', shirt: '#4f9a6b', pants: '#5a4634', adult: true, glasses: true },
    minh: { sex: 'm', skin: '#e3b184', hair: '#1f1a17', style: 'spiky', shirt: '#d64545', pants: '#22252c', tall: true },
    phong: { sex: 'm', skin: '#e8b98c', hair: '#3b2a1c', style: 'short', shirt: '#f0b429', pants: '#1f3a5f', tall: true, headband: '#ffffff' },
    lan: { sex: 'f', skin: '#f4cfa8', hair: '#241a15', style: 'pony', shirt: '#f08aa8', pants: '#4b5a8a', apron: '#f6f1e3', backpack: '#3f7fd6' },
    nam: { sex: 'm', skin: '#eec39a', hair: '#15110f', style: 'short', shirt: '#f4f4f0', pants: '#2f3b52', glasses: true, backpack: '#3f7fd6' },
    // Phố Bạch Đằng (từ vụ "Chiếc vòng trong phòng khoá kín")
    hanh: { sex: 'f', skin: '#f0c8a2', hair: '#c9c9cf', style: 'bun', shirt: '#7a4f6b', pants: '#4a3b33', adult: true, glasses: true },
    tuan: { sex: 'm', skin: '#e2b185', hair: '#1c1613', style: 'short', shirt: '#3f8f6b', pants: '#34405a', tall: true, apron: '#f6f1e3' },
    thuha: { sex: 'f', skin: '#f3cba4', hair: '#4a2c1c', style: 'bob', shirt: '#e8734a', pants: '#3b4a63', adult: true, camera: true },
    // Mùa 1, vụ 3–8 (docs/mua-1.md, mục 6)
    dung: { sex: 'm', skin: '#e6b88e', hair: '#1d1712', style: 'cap', hat: '#d64545', shirt: '#d64545', pants: '#2c3550', adult: true },
    dat: { sex: 'm', skin: '#e0ae80', hair: '#191411', style: 'short', shirt: '#6b7f99', pants: '#2b2f38', tall: true },
    ngan: { sex: 'f', skin: '#f4d0ab', hair: '#2a1d16', style: 'pony', shirt: '#b9a3e3', pants: '#5a6a9a' },
    tu: { sex: 'm', skin: '#dba67a', hair: '#9a9ca2', style: 'cap', hat: '#f7f7f2', shirt: '#f7f7f2', pants: '#3a3f4a', adult: true, apron: '#f1ece0', moustache: true },
    khang: { sex: 'm', skin: '#d8a678', hair: '#14110f', style: 'cap', hat: '#262a33', shirt: '#3a3f4a', pants: '#1e2128', adult: true },
    hung: { sex: 'm', skin: '#d4a072', hair: '#2a2420', style: 'cap', hat: '#3b4f6b', shirt: '#5b7290', pants: '#2c3550', adult: true, moustache: true },
    binh: { sex: 'm', skin: '#ecbf95', hair: '#221a14', style: 'short', shirt: '#f2efe6', pants: '#3f4a5c', adult: true, glasses: true },
    banam: { sex: 'f', skin: '#e6b48a', hair: '#bdbdc4', style: 'bun', shirt: '#b8433a', pants: '#3b2f2a', adult: true },
    luc: { sex: 'm', skin: '#dcaa7c', hair: '#1a1512', style: 'spiky', shirt: '#4f8a52', pants: '#33302c', tall: true },
    quan: { sex: 'm', skin: '#e4b386', hair: '#1f1914', style: 'short', shirt: '#2f6f8f', pants: '#2a2e37', adult: true },
    vy: { sex: 'f', skin: '#f5d2ae', hair: '#1e1612', style: 'long', shirt: '#7ec8c0', pants: '#4a557a', backpack: '#e86aa0' },
    quach: { sex: 'm', skin: '#e2b38a', hair: '#3a3a3f', style: 'short', shirt: '#2f3440', pants: '#252830', adult: true, glasses: true },
    muop: { sex: 'm', animal: 'cat', fur: '#e8973a', skin: '#e8973a', hair: '#c9772a', style: 'short', shirt: '#fff7ea', pants: '#e8973a' },
  },
};
