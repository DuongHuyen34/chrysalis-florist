const express = require('express');
const { 
    addOrderItems, 
    getOrderById, 
    getMyOrders,
    updateOrderToPaid
} = require('../controllers/orderController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.route('/').post(protect, addOrderItems);
router.route('/my-orders').get(protect, getMyOrders);
router.route('/:id').get(protect, getOrderById);

// Chỉ Admin mới có quyền xác nhận đơn hàng đã thanh toán
// Giả sử vai trò Admin trong DB của bạn là 'admin'
router.route('/:id/pay').put(protect, authorize('admin'), updateOrderToPaid);

module.exports = router;