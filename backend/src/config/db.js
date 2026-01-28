// server/src/config/db.js
const mongoose = require('mongoose');

// Hàm kết nối cơ sở dữ liệu
const connectDB = async () => {
    // Đảm bảo MONGO_URI được thiết lập trong file .env
    const uri = process.env.MONGO_URI; 

    if (!uri) {
        console.error('LỖI: MONGO_URI chưa được định nghĩa trong file .env');
        process.exit(1);
    }

    try {
        const conn = await mongoose.connect(uri);
        // Thông báo thành công
        console.log(`[MongoDB] Đã kết nối thành công: ${conn.connection.host}`);
    } catch (err) {
        // Xử lý lỗi kết nối
        console.error(`[MongoDB] Lỗi kết nối: ${err.message}`);
        // Thoát process với lỗi
        process.exit(1); 
    }
};

module.exports = connectDB;