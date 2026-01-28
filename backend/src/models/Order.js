const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderItems: [{
        name: { type: String, required: true },
        qty: { type: Number, required: true },
        image: { type: String },
        price: { type: Number, required: true },
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }
    }],
    shippingAddress: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        phone: { type: String, required: true },
    },
    totalPrice: { type: Number, required: true, default: 0.0 },
    paymentMethod: { type: String, required: true, default: 'COD' },
    
    // Lưu thông tin để đối soát chuyển khoản
    paymentDetails: {
        transferCode: { type: String, unique: true }, // VD: DH-6F3A21
        bankTransactionId: { type: String },         // Lưu mã GD ngân hàng sau khi xác nhận
    },

    status: { 
        type: String, 
        enum: ['Awaiting Payment', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Processing' 
    },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
    isDelivered: { type: Boolean, default: false },
    deliveredAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);