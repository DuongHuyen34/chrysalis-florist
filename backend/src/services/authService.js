const User = require('../models/User');

const registerUser = async (userData) => {
    return await User.create(userData);
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
        throw new Error('Email hoặc mật khẩu không hợp lệ');
    }
    return user.getSignedJwtToken();
};

const getProfile = async (id) => {
    // Populate wishlist để lấy tên sản phẩm yêu thích
    return await User.findById(id).select('-password').populate('wishlist', 'name imageUrl price');
};

const updateProfile = async (id, updateData) => {
    const updateFields = {
        name: updateData.name,
        address: updateData.address,
        avatar: updateData.avatar,
        // Thêm 2 trường này để cho phép update
        gender: updateData.gender,
        birthday: updateData.birthday
    };

    // Loại bỏ các trường undefined
    Object.keys(updateFields).forEach(key => updateFields[key] === undefined && delete updateFields[key]);

    const user = await User.findByIdAndUpdate(id, updateFields, { new: true, runValidators: true }).select('-password');
    if (!user) throw new Error('Không tìm thấy người dùng');
    return user;
};
// -------------------------
const uploadAvatar = async (userId, avatarUrl) => {
    const user = await User.findByIdAndUpdate(
        userId, 
        { avatar: avatarUrl }, 
        { new: true }
    ).select('-password');
    
    return user;
};

// Toggle sản phẩm vào danh sách yêu thích
const toggleWishlist = async (userId, productId) => {
    const user = await User.findById(userId);
    if (!user) throw new Error('Người dùng không tồn tại');

    const index = user.wishlist.indexOf(productId);

    if (index > -1) {
        user.wishlist.splice(index, 1); // Xóa khỏi wishlist
    } else {
        user.wishlist.push(productId); // Thêm vào wishlist
    }

    await user.save();
    return user.wishlist;
};

module.exports = { registerUser, loginUser, getProfile, updateProfile, toggleWishlist };