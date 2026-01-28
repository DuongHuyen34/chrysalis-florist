const express = require('express');
// Import thêm 2 hàm mới (chúng ta sẽ viết ở Bước 2)
const { 
    getUserCart, 
    updateCart, 
    updateCartItemQty,
    removeCartItem,
    removeMultipleItems
} = require('../controllers/cartController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.use(protect);

// Xử lý đường dẫn gốc: /api/cart
router.route('/')
    .get(getUserCart)

    
router.post('/add', updateCart);
// --- THÊM ĐOẠN NÀY ĐỂ KHỚP VỚI FRONTEND ---
// Xử lý đường dẫn có ID: /api/cart/:id
router.delete('/remove-multiple', removeMultipleItems);
router.route('/:id')
    .put(updateCartItemQty)   // Xử lý PUT (Tăng giảm số lượng)
    .delete(removeCartItem);  // Xử lý DELETE (Xóa sản phẩm)
// ------------------------------------------

module.exports = router;
