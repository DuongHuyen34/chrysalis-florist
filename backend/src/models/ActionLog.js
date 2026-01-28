const mongoose = require('mongoose');

const actionLogSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: false // Cho phép null nếu muốn track cả khách vãng lai (nhưng bài yêu cầu sinh viên nên thường là đã login)
    },
    actionType: { 
        type: String, 
        required: true,
        enum: ['LOGIN', 'VIEW_PRODUCT', 'ADD_TO_CART', 'CHECKOUT', 'LOGOUT'] // Các loại hành vi
    },
    description: { type: String }, // Chi tiết: VD "Xem sản phẩm A", "Thêm sản phẩm B"
    ipAddress: { type: String },
    userAgent: { type: String }, // Trình duyệt/Thiết bị
}, { 
    timestamps: true // Tự động tạo createdAt (thời gian hành vi)
});

module.exports = mongoose.model('ActionLog', actionLogSchema);