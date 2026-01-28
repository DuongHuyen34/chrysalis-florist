// controllers/userController.js
const User = require("../models/User");
const asyncHandler = require('../middlewares/asyncHandler');
const fs = require("fs");
const path = require("path");

// @desc    Lấy thông tin profile
// @route   GET /api/user/profile
// @access  Private
exports.getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id).select("-password -verificationCode -resetPasswordCode");
    
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});

// @desc    Cập nhật thông tin profile (Gộp logic từ cả 2 file cũ)
// @route   PUT /api/user/profile
// @access  Private
exports.updateProfile = asyncHandler(async (req, res) => {
    // 1. Lấy tất cả các trường có thể update từ req.body
    const { username, fullName, name, phone, gender, birthday, language } = req.body;

    // 2. Kiểm tra trùng username (Logic quan trọng của userController cũ)
    if (username && username !== req.user.username) {
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Username already exists" });
        }
    }

    // 3. Chuẩn bị dữ liệu update
    const updateData = {
        username,
        phone,       // Lấy từ authController cũ
        gender,
        birthday,
        language,
        name: fullName || name // Ưu tiên fullName, fallback sang name
    };

    // 4. Loại bỏ các trường undefined/null để tránh ghi đè dữ liệu cũ bằng rỗng
    Object.keys(updateData).forEach(key => 
        (updateData[key] === undefined || updateData[key] === null) && delete updateData[key]
    );

    // 5. Update vào DB
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        updateData,
        { new: true, runValidators: true }
    ).select("-password -verificationCode -resetPasswordCode");

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: updatedUser
    });
});

// @desc    Upload user avatar (Đã sửa URL động)
// @route   POST /api/user/avatar
// @access  Private
exports.uploadAvatar = asyncHandler(async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // ✅ SỬA LỖI: Dùng URL động thay vì localhost cứng
    // req.protocol: 'http' hoặc 'https'
    // req.get('host'): 'localhost:5000' hoặc domain thật khi deploy
    const avatarUrl = `${req.protocol}://${req.get('host')}/uploads/avatars/${req.file.filename}`;
    
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        { avatar: avatarUrl },
        { new: true }
    ).select("-password");

    if (!updatedUser) {
        // Xóa file nếu update db thất bại
        if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
        return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
        success: true,
        message: "Avatar uploaded successfully",
        data: updatedUser,
        avatar: avatarUrl
    });
});

// @desc    Delete user avatar
// @route   DELETE /api/user/avatar
// @access  Private
exports.deleteAvatar = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Xóa file vật lý
    if (user.avatar) {
        // Trích xuất tên file từ URL
        const filename = user.avatar.split('/').pop();
        // Đảm bảo đường dẫn đúng tới folder uploads/avatars
        const filePath = path.join(__dirname, '../../public/uploads/avatars', filename);
        
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    }

    // Update DB
    user.avatar = ""; // Hoặc null
    await user.save();

    res.status(200).json({
        success: true,
        message: "Avatar deleted successfully",
        data: user
    });
});