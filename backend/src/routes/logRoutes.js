const express = require('express');
const router = express.Router();
const { logActivity, getLogStats } = require('../controllers/logController');
const { protect } = require('../middlewares/auth'); // Middleware xác thực

// API ghi log (Cho phép cả user chưa login ghi log xem hàng, hoặc bắt buộc login tùy bạn)
// Ở đây tôi dùng middleware 'protect' nhưng set nó optional trong controller logic
// Để đơn giản cho bài tập, ta giả sử user đã login mới track.
router.post('/', protect, logActivity);

// API xem thống kê (Chỉ Admin)
// Bạn nên thêm middleware checkAdmin vào đây nếu có
router.get('/stats', protect, getLogStats);

module.exports = router;