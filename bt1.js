const thuVien = {
  danhSachSach: [],
  themSach: function(tieuDe, tacGia, namXuatBan) {
    const sachMoi = {
      tieuDe: tieuDe,
      tacGia: tacGia,
      namXuatBan: namXuatBan,
      daMuon: false
    };
    this.danhSachSach.push(sachMoi);
    console.log(`Đã thêm sách: "${tieuDe}" của tác giả ${tacGia}.`);
  },
  timSach: function(tieuDe) {
    for (let sach of this.danhSachSach) {
      if (sach.tieuDe === tieuDe) {
        return sach;
      }
    }
    return null;
  },
  muonSach: function(tieuDe) {
    const sachCanMuon = this.timSach(tieuDe);
    if (sachCanMuon) {
      if (!sachCanMuon.daMuon) {
        sachCanMuon.daMuon = true;
        console.log(`Bạn đã mượn thành công sách "${tieuDe}".`);
      } else {
        console.log(`Sách "${tieuDe}" đã được mượn.`);
      }
    } else {
      console.log(`Không tìm thấy sách có tiêu đề "${tieuDe}".`);
    }
  }
};
