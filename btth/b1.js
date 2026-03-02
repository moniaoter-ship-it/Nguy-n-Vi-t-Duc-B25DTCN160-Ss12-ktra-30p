let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function NuDiemCao(danhSach) {

  let danhSachNu = [];

  for (let i = 0; i < danhSach.length; i++) {
    if (danhSach[i].gender === "Nữ") {
      danhSachNu.push(danhSach[i]);
    }
  }

  for (let i = 0; i < danhSachNu.length - 1; i++) {
    for (let j = i + 1; j < danhSachNu.length; j++) {
      if (danhSachNu[i].score < danhSachNu[j].score) {
        let temp = danhSachNu[i];
        danhSachNu[i] = danhSachNu[j];
        danhSachNu[j] = temp;
      }
    }
  }

  return danhSachNu;
}

function TenQuaMon(danhSach) {

  let danhSachTen = [];

  for (let i = 0; i < danhSach.length; i++) {
    if (danhSach[i].score >= 5) {
      danhSachTen.push(danhSach[i].name);
    }
  }

  return danhSachTen;
}

function DiemTrungBinhNam(danhSach) {

  let tong = 0;
  let dem = 0;

  for (let i = 0; i < danhSach.length; i++) {
    if (danhSach[i].gender === "Nam") {
      tong += danhSach[i].score;
      dem++;
    }
  }

  return tong / dem;
}

console.log("Sinh viên nữ (cao → thấp):");
console.log(NuDiemCao(students));

console.log("Tên sinh viên qua môn:");
console.log(TenQuaMon(students));

console.log("Điểm trung bình nam:");
console.log(DiemTrungBinhNam(students).toFixed(1));