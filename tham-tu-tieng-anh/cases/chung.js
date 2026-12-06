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
  },
};
