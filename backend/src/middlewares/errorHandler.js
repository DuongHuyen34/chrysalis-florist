// server/src/middlewares/errorHandler.js
/**
 * Global Error Handler Middleware
 * @desc Nhận tất cả lỗi từ next(error) và gửi phản hồi JSON chuẩn hóa.
 * @param {Object} err Đối tượng lỗi
 * @param {Object} req Request object
 * @param {Object} res Response object
 * @param {Function} next Next middleware function
 */
const errorHandler = (err, req, res, next) => {
    // Nếu lỗi chưa có mã trạng thái, mặc định là 500 (Internal Server Error)
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    // Tạo bản sao lỗi, đảm bảo lỗi luôn là đối tượng Error
    let error = { ...err, message: err.message };

    // --- Xử lý các loại lỗi MongoDB/Mongoose đặc biệt ---

    // 1. Lỗi CastError (ID không hợp lệ)
    if (err.name === 'CastError') {
        const message = `Không tìm thấy tài nguyên. ID: ${err.value} không hợp lệ.`;
        error = { ...error, message, statusCode: 404 };
    }

    // 2. Lỗi Duplicate Key (Email đã tồn tại - code 11000)
    if (err.code === 11000) {
        const message = `Giá trị bị trùng lặp: ${Object.keys(err.keyValue)} đã tồn tại.`;
        error = { ...error, message, statusCode: 400 };
    }

    // 3. Lỗi Validation (Mongoose validation errors)
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(val => val.message);
        const message = `Lỗi Validation: ${messages.join(', ')}`;
        error = { ...error, message, statusCode: 400 };
    }
    
    // --- Gửi phản hồi lỗi cuối cùng về client ---
    res.status(error.statusCode || statusCode).json({
        success: false,
        message: error.message || 'Lỗi Server không xác định',
        // Chỉ hiển thị stack trace khi ở môi trường dev
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};

module.exports = errorHandler;