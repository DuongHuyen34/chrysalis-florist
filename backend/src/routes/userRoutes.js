const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// 👇 KIỂM TRA LẠI TÊN FILE CỦA BẠN: auth.js hay authMiddleware.js?
// Dựa vào ảnh cũ thì là auth.js, nhưng nếu bạn đổi tên thì sửa dòng dưới
const { protect } = require("../middlewares/auth"); 

// --- CẤU HÌNH MULTER (UPLOAD ẢNH) ---

// 1. Định nghĩa thư mục lưu: public/uploads/avatars
const uploadDir = path.join(__dirname, "../../public/uploads/avatars");

// 2. Tạo thư mục nếu chưa có (Tránh lỗi nếu folder không tồn tại)
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 3. Cấu hình Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Đặt tên file: avatar-{userId}-{timestamp}.jpg
    // req.user.id có được nhờ middleware protect chạy trước
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, "avatar-" + req.user.id + "-" + uniqueSuffix + path.extname(file.originalname));
  }
});

// 4. Filter chỉ nhận ảnh
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Chỉ chấp nhận file ảnh (jpg, jpeg, png, gif)!"), false);
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Giới hạn 5MB
  fileFilter: fileFilter
});

// --- CÁC ROUTES PROFILE (PROTECTED) ---

// Áp dụng middleware protect cho TẤT CẢ các route bên dưới
router.use(protect);

// 1. Xem & Sửa thông tin cá nhân
router.get("/profile", userController.getProfile);
router.put("/profile", userController.updateProfile);

// 2. Upload Avatar
// upload.single('avatar') sẽ xử lý file trước khi vào controller
router.post("/avatar", upload.single("avatar"), userController.uploadAvatar);

// 3. Xóa Avatar
router.delete("/avatar", userController.deleteAvatar);

module.exports = router;