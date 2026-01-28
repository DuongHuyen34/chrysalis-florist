// server/src/middlewares/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User'); 
const asyncHandler = require('./asyncHandler'); 

exports.protect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } 

    if (!token) {
        return res.status(401).json({ success: false, message: 'Truy cập bị từ chối, không có token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');

        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Người dùng không còn tồn tại' });
        }
        
        next();

    } catch (err) {
        return res.status(401).json({ success: false, message: 'Token không hợp lệ hoặc đã hết hạn' });
    }
});

exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ success: false, message: `Người dùng với vai trò ${req.user.role} không có quyền truy cập route này` });
        }
        next();
    };
};