const Order = require('../models/Order');

// Tạo đơn hàng mới
const createOrder = async (orderData) => {
    const order = new Order(orderData);

    if (order.paymentMethod === 'BankTransfer') {
        // Sinh mã chuyển khoản duy nhất (6 ký tự cuối ID đơn hàng)
        const code = order._id.toString().slice(-6).toUpperCase();
        order.paymentDetails.transferCode = `DH${code}`;
        order.status = 'Awaiting Payment';
    }

    await order.save();
    return order;
};

// Hàm tạo Link QR (Dùng VietQR API)
const generateVietQRUrl = (order) => {
    const BANK_ID = 'MBBANK';
    const ACCOUNT_NO = '123456789';
    const ACCOUNT_NAME = 'NGUYEN VAN A';
    
    return `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-compact.png?amount=${order.totalPrice}&addInfo=${order.paymentDetails.transferCode}&accountName=${ACCOUNT_NAME}`;
};

const getOrderDetails = async (orderId) => {
    const order = await Order.findById(orderId).populate('user', 'name email');
    if (!order) throw new Error('Không tìm thấy đơn hàng');
    return order;
};

const getUserOrders = async (userId) => {
    return await Order.find({ user: userId }).sort({ createdAt: -1 });
};

module.exports = { createOrder, getOrderDetails, getUserOrders, generateVietQRUrl };