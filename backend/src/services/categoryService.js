const Category = require('../models/Category');

// Tạo Danh mục mới (Dùng cho Admin)
const createCategory = async (categoryData) => {
    // Đảm bảo không có Category nào trùng tên
    const existingCategory = await Category.findOne({ name: categoryData.name });
    if (existingCategory) {
        throw new Error('Danh mục đã tồn tại.');
    }
    const category = new Category(categoryData);
    await category.save();
    return category;
};

// Lấy tất cả Danh mục (Dùng cho Frontend)
const getAllCategories = async () => {
    return await Category.find({}).sort('name');
};

module.exports = {
    createCategory,
    getAllCategories
};