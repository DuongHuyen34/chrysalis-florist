const ActionLog = require('../models/ActionLog');
const asyncHandler = require('../middlewares/asyncHandler');

// @desc    Ghi nhận hành vi (API gọi từ Frontend hoặc Internal)
// @route   POST /api/logs
// @access  Public (hoặc Private tùy logic)
exports.logActivity = asyncHandler(async (req, res) => {
    const { actionType, description } = req.body;
    
    // Lấy ID user nếu đã đăng nhập via middleware protect
    const userId = req.user ? req.user._id : null; 

    await ActionLog.create({
        user: userId,
        actionType,
        description,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
    });

    res.status(201).json({ success: true });
});

// @desc    Lấy thống kê hành vi (Cho Admin)
// @route   GET /api/logs/stats
// @access  Private (Admin)
exports.getLogStats = asyncHandler(async (req, res) => {
    // 1. Lấy danh sách logs mới nhất
    const logs = await ActionLog.find()
        .populate('user', 'name email') // Lấy thông tin người dùng
        .sort({ createdAt: -1 })
        .limit(100); // Giới hạn 100 dòng mới nhất

    // 2. Thống kê số lượng theo loại hành vi
    const stats = await ActionLog.aggregate([
        {
            $group: {
                _id: '$actionType',
                count: { $sum: 1 }
            }
        }
    ]);

    res.status(200).json({
        success: true,
        data: {
            logs,
            stats
        }
    });
});