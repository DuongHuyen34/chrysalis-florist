// controllers/authController.js
const authService = require('../services/authService');
const asyncHandler = require('../middlewares/asyncHandler');
const User = require("../models/User");
const { sendEmail } = require("../utils/email");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const ActionLog = require('../models/ActionLog');

// --- CÁC HÀM HELPER NỘI BỘ ---
const generateCode = (length = 6) => {
  let code = "";
  for (let i = 0; i < length; i++) code += Math.floor(Math.random() * 10);
  return code;
};

const signToken = (user, jwtSecret, expiresIn) =>
  jwt.sign({ id: user._id, email: user.email }, jwtSecret, { expiresIn });

// --- CÁC HÀM CONTROLLER CHÍNH ---

// 1. Đăng ký (Register)
exports.register = asyncHandler(async (req, res) => {
    // Logic đăng ký gọi qua Service để tái sử dụng
    // Lưu ý: authService.registerUser cần trả về user đã tạo
    const { name, email, password } = req.body;
    
    // Nếu bạn muốn dùng logic cũ (tự handle verify code) thì viết trực tiếp ở đây,
    // Nhưng để nhất quán với Code 2 của bạn, ta dùng service:
    const user = await authService.registerUser({ name, email, password });
    
    // Tạo verify code thủ công nếu Service chưa làm (dựa trên code cũ của bạn)
    const code = generateCode(6);
    user.verificationCode = code;
    user.verificationCodeExpires = new Date(Date.now() + (Number(process.env.OTP_EXPIRES_MIN || 10) * 60 * 1000));
    await user.save();

    // Gửi email
    try {
        await sendEmail({
            to: user.email,
            subject: "Verify your email",
            html: `<p>Hi ${user.name},</p>
                   <p>Your verification code is: <strong>${code}</strong></p>`,
            config: process.env
        });
    } catch (err) {
        console.error("Email send failed:", err);
    }

    const token = user.getSignedJwtToken();
    res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email } });
});

// 2. Đăng nhập (Login/Signin)
exports.signin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Vui lòng cung cấp email và mật khẩu' });
    }

    // Gọi service login (đã bao gồm check password)
    const token = await authService.loginUser(email, password);

    // Lấy thông tin user để trả về
    const user = await User.findOne({ email }).select('-password');

    await ActionLog.create({
        user: user._id,
        actionType: 'LOGIN',
        description: `Người dùng ${user.name} đã đăng nhập`,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
    });
    
    res.status(200).json({ 
        success: true, 
        token,
        user // Trả về full info user để frontend dùng
    });
});
exports.login = exports.signin; // Alias

// 3. Xác thực Email (Verify)
exports.verifyEmail = asyncHandler(async (req, res) => {
    const { email, code } = req.body;
    if (!email || !code) return res.status(400).json({ message: "Email and code required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "No user found" });
    if (user.isVerified) return res.status(400).json({ message: "Already verified" });

    if (user.verificationCode !== code || user.verificationCodeExpires < Date.now()) {
        return res.status(400).json({ message: "Invalid or expired code" });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save();

    res.status(200).json({ success: true, message: "Email verified successfully" });
});

// 4. Gửi lại mã xác thực (Resend Verify)
exports.resendVerification = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "No user found" });

    const code = generateCode(6);
    user.verificationCode = code;
    user.verificationCodeExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendEmail({
        to: user.email,
        subject: "New Verification Code",
        html: `<p>Code: <strong>${code}</strong></p>`,
        config: process.env
    });

    res.status(200).json({ success: true, message: "Verification code resent" });
});

// 5. Quên mật khẩu (Forgot Password)
exports.forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const code = generateCode(6);
    user.resetPasswordCode = code;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    await sendEmail({
        to: user.email,
        subject: "Password Reset Code",
        html: `<p>Reset Code: <strong>${code}</strong></p>`,
        config: process.env
    });

    res.status(200).json({ success: true, message: "Reset code sent to email" });
});

// 6. Đặt lại mật khẩu (Reset Password)
exports.resetPassword = asyncHandler(async (req, res) => {
    const { email, code, newPassword } = req.body;
    const user = await User.findOne({ email }).select('+password'); // Cần load để save kích hoạt hash
    
    if (!user || user.resetPasswordCode !== code || user.resetPasswordExpires < Date.now()) {
        return res.status(400).json({ message: "Invalid or expired code" });
    }

    user.password = newPassword; // Hook pre-save sẽ hash pass này
    user.resetPasswordCode = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({ success: true, message: "Password reset successful" });
});