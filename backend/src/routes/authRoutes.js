const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Lưu ý: File này KHÔNG CẦN Multer và KHÔNG CẦN middleware protect
// Vì các chức năng đăng ký/đăng nhập đều là Public

// --- CÁC ROUTES XÁC THỰC (PUBLIC) ---

// Đăng ký & Đăng nhập
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/signin", authController.signin); // Alias cho login

// Xác thực Email
router.post("/verify", authController.verifyEmail);
router.post("/resend-verify", authController.resendVerification);

// Quên & Đặt lại mật khẩu
router.post("/forgot", authController.forgotPassword);
router.post("/reset", authController.resetPassword);

// ❌ ĐÃ XÓA: Route /me, /updateMe, /upload-avatar (Đã chuyển sang userRoutes)

module.exports = router;