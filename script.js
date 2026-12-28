// ====== 1. MENU TRÊN ĐIỆN THOẠI ======
let nutMenu = document.getElementById("nutMenu");
let menu = document.getElementById("menu");

// Bấm nút Menu thì mở hoặc đóng menu
nutMenu.addEventListener("click", function () {
  if (menu.className === "menu") {
    menu.className = "menu mo";
    nutMenu.textContent = "Đóng";
  } else {
    menu.className = "menu";
    nutMenu.textContent = "Menu";
  }
});

// Bấm một mục trong menu thì tự đóng menu lại
let cacLinkMenu = menu.getElementsByTagName("a");
for (let i = 0; i < cacLinkMenu.length; i++) {
  cacLinkMenu[i].addEventListener("click", function () {
    menu.className = "menu";
    nutMenu.textContent = "Menu";
  });
}


// ====== 2. LỌC DỰ ÁN THEO NHÓM ======
let cacNutLoc = document.getElementsByClassName("loc");
let cacDuAn = document.getElementById("du-an").getElementsByClassName("the");

// Hàm lọc: nhom là "tatca", "web" hoặc "app"
function locDuAn(nhom) {
  // Bỏ màu chọn ở tất cả các nút
  for (let i = 0; i < cacNutLoc.length; i++) {
    cacNutLoc[i].className = "loc";
    if (cacNutLoc[i].value === nhom) {
      cacNutLoc[i].className = "loc dang-chon";
    }
  }

  // Hiện hoặc ẩn từng dự án
  for (let i = 0; i < cacDuAn.length; i++) {
    if (nhom === "tatca" || cacDuAn[i].className.indexOf(nhom) !== -1) {
      cacDuAn[i].style.display = "block";
    } else {
      cacDuAn[i].style.display = "none";
    }
  }
}

for (let i = 0; i < cacNutLoc.length; i++) {
  cacNutLoc[i].addEventListener("click", function () {
    locDuAn(cacNutLoc[i].value);
  });
}


// ====== 3. CHI TIẾT DỰ ÁN (đúng thứ tự 3 dự án trong HTML) ======
let thongTinDuAn = [
  {
    ten: "Web bán quần áo",
    anh: "du-an-1.jpg",
    baiToan: "Làm giao diện web đẹp, đúng yêu cầu của đề.",
    chucNang: "Header có logo và menu, tiêu đề chính, 6 thẻ sản phẩm; bố cục Flexbox và Grid, responsive, hiệu ứng rê chuột.",
    dongGop: "Viết code HTML.",
    khoKhan: "Mô tả lệch dòng: giới hạn 2 dòng bằng -webkit-line-clamp. Tràn ngang: dùng box-sizing. Ảnh méo: width 100%, height auto.",
    ketQua: "Hoàn thiện trang 6 sản phẩm; nắm vững box-sizing, Flexbox và Grid."
  },
  {
    ten: "Giải toán bằng JavaScript",
    anh: "du-an-2.png",
    baiToan: "Viết JavaScript chạy được và đúng yêu cầu.",
    chucNang: "Kiểm tra và liệt kê số hoàn hảo, đếm ký tự trong chuỗi, kiểm tra mật khẩu hợp lệ.",
    dongGop: "Viết code HTML.",
    khoKhan: "Số hoàn hảo chạy chậm: duyệt ước đến căn bậc hai. Đếm ký tự dễ nhầm: kiểm tra riêng từng loại. Mật khẩu: dùng biến cờ cho từng điều kiện.",
    ketQua: "Hoàn thành 3 bài bằng function declaration; biết tách xử lý khỏi giao diện và kiểm tra dữ liệu đầu vào."
  },
  {
    ten: "Trang giới thiệu FlowAI",
    anh: "du-an-3.png",
    baiToan: "Trình bày trang giới thiệu nhiều cột và bảng kế hoạch 3 Sprint gộp ô mà không dùng CSS.",
    chucNang: "Thanh điều hướng, giới thiệu, danh sách công việc mẫu, 6 tính năng, 3 bước hoạt động, bảng giá 3 gói và bảng phân bổ nguồn lực.",
    dongGop: "Thiết kế và code toàn bộ giao diện.",
    khoKhan: "Dễ lệch cột khi dùng colspan, rowspan: tính kỹ số cột từng hàng, chỉnh width, valign, cellpadding.",
    ketQua: "Nắm vững bảng HTML, gộp ô và liên kết neo."
  }
];

let hopThoai = document.getElementById("hopThoai");

// Hàm mở hộp thoại và điền thông tin của dự án số "so"
function moHopThoai(so) {
  let duAn = thongTinDuAn[so];
  document.getElementById("tieuDeDuAn").textContent = duAn.ten;
  document.getElementById("anhDuAn").src = duAn.anh;
  document.getElementById("anhDuAn").alt = duAn.ten;
  document.getElementById("baiToan").textContent = duAn.baiToan;
  document.getElementById("chucNang").textContent = duAn.chucNang;
  document.getElementById("dongGop").textContent = duAn.dongGop;
  document.getElementById("khoKhan").textContent = duAn.khoKhan;
  document.getElementById("ketQua").textContent = duAn.ketQua;
  hopThoai.style.display = "flex";
}

// Hàm đóng hộp thoại
function dongHopThoai() {
  hopThoai.style.display = "none";
}

// Gắn sự kiện cho 3 nút "Xem chi tiết"
let cacNutChiTiet = document.getElementsByClassName("nut-chi-tiet");
for (let i = 0; i < cacNutChiTiet.length; i++) {
  cacNutChiTiet[i].addEventListener("click", function () {
    moHopThoai(i);
  });
}

document.getElementById("nutDong").addEventListener("click", dongHopThoai);

// Nhấp vào ảnh trong hộp thoại để xem full ảnh, nhấp vào ảnh full để đóng
let hopThoaiAnh = document.getElementById("hopThoaiAnh");
document.getElementById("anhDuAn").addEventListener("click", function () {
  document.getElementById("anhFull").src = this.src;
  hopThoaiAnh.style.display = "flex";
});

hopThoaiAnh.addEventListener("click", function () {
  hopThoaiAnh.style.display = "none";
});

// Nhấn phím Esc cũng đóng hộp thoại
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    dongHopThoai();
    hopThoaiAnh.style.display = "none";
  }
});


// ====== 4. KIỂM TRA FORM LIÊN HỆ ======
function xoaLoi() {
  document.getElementById("loiHoTen").textContent = "";
  document.getElementById("loiEmail").textContent = "";
  document.getElementById("loiChuDe").textContent = "";
  document.getElementById("loiNoiDung").textContent = "";
  document.getElementById("thongBao").textContent = "";
}

document.getElementById("formLienHe").addEventListener("submit", function (event) {
  event.preventDefault(); // không cho trang tải lại

  xoaLoi();

  let hoTen = document.getElementById("hoTen").value;
  let email = document.getElementById("email").value;
  let chuDe = document.getElementById("chuDe").value;
  let noiDung = document.getElementById("noiDung").value;

  let coLoi = false;

  // Không chấp nhận chỉ có khoảng trắng
  if (hoTen.replace(/\s/g, "") === "") {
    document.getElementById("loiHoTen").textContent = "Vui lòng nhập họ tên.";
    coLoi = true;
  }

  if (email.replace(/\s/g, "") === "") {
    document.getElementById("loiEmail").textContent = "Vui lòng nhập email.";
    coLoi = true;
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    document.getElementById("loiEmail").textContent = "Email chưa đúng định dạng.";
    coLoi = true;
  }

  if (chuDe.replace(/\s/g, "").length < 5) {
    document.getElementById("loiChuDe").textContent = "Chủ đề cần ít nhất 5 ký tự.";
    coLoi = true;
  }

  if (noiDung.replace(/\s/g, "").length < 20) {
    document.getElementById("loiNoiDung").textContent = "Nội dung cần ít nhất 20 ký tự.";
    coLoi = true;
  }

  // Chỉ báo thành công khi không có lỗi nào
  if (coLoi === false) {
    document.getElementById("thongBao").textContent =
      "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
  }
});


// ====== 5. GIAO DIỆN SÁNG / TỐI (nhớ lựa chọn bằng localStorage) ======
let nutGiaoDien = document.getElementById("nutGiaoDien");

// Hàm áp dụng giao diện: kieu là "toi" hoặc "sang"
function apDungGiaoDien(kieu) {
  if (kieu === "toi") {
    document.body.className = "toi";
    nutGiaoDien.textContent = "Giao diện sáng";
  } else {
    document.body.className = "";
    nutGiaoDien.textContent = "Giao diện tối";
  }
}

// Mở trang thì đọc lựa chọn đã lưu
apDungGiaoDien(localStorage.getItem("giaoDien"));

// Bấm nút thì đổi giao diện và lưu lại
nutGiaoDien.addEventListener("click", function () {
  if (document.body.className === "toi") {
    apDungGiaoDien("sang");
    localStorage.setItem("giaoDien", "sang");
  } else {
    apDungGiaoDien("toi");
    localStorage.setItem("giaoDien", "toi");
  }
});


// ====== 6. VỀ ĐẦU TRANG VÀ NĂM HIỆN TẠI ======
document.getElementById("nutVeDau").addEventListener("click", function () {
  window.scrollTo(0, 0);
});

document.getElementById("nam").textContent = new Date().getFullYear();