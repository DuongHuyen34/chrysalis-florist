const express = require('express');
const { createCategory, getCategories } = require('../controllers/categoryController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

// 1. GET /api/categories: Lấy danh sách danh mục (Public - Dùng cho Trang chủ/Lọc)
router.route('/')
    .get(getCategories)
    // 2. POST /api/categories: Tạo danh mục mới (Private - Chỉ Admin)
    .post(protect, authorize('admin'), createCategory); 

module.exports = router;