const Product = require('../models/Product');
// Không cần import asyncHandler ở đây, nó chỉ dùng trong Controller

// Tạo Sản phẩm mới (CRUD - C)
const createProduct = async (productData) => {
    const product = new Product(productData);
    await product.save();
    return product;
};

// Lấy tất cả Sản phẩm (CRUD - R)
const getAllProducts = async (query) => {
    const { keyword, category, minPrice, maxPrice, sortBy } = query;
    let filter = {};

    // 1. Tìm kiếm theo từ khóa
    if (keyword) {
        filter.name = { $regex: keyword, $options: 'i' }; 
    }

    // 2. Lọc theo danh mục (category đã là ObjectId)
    if (category) {
        filter.category = category;
    }
    
    // 3. Lọc theo khoảng giá
    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = minPrice;
        if (maxPrice) filter.price.$lte = maxPrice;
    }

    // Sắp xếp
    let sortOptions = { createdAt: -1 };
    if (sortBy) {
        sortOptions = { [sortBy]: query.order === 'asc' ? 1 : -1 };
    }

    // --- QUAN TRỌNG: POPULATE CATEGORY (Lấy tên và icon của danh mục) ---
    return await Product.find(filter)
        .populate('category', 'name iconUrl') 
        .sort(sortOptions);
};

// Lấy Sản phẩm theo ID (CRUD - R)
const getProductById = async (id) => {
    // --- QUAN TRỌNG: POPULATE CATEGORY VÀ USER TRONG REVIEWS ---
    const product = await Product.findById(id)
        .populate('category', 'name iconUrl')
        .populate('reviews.user', 'name'); // Lấy tên người đánh giá
        
    if (!product) {
        throw new Error('Không tìm thấy sản phẩm');
    }
    return product;
};

// Cập nhật Sản phẩm (CRUD - U)
const updateProduct = async (id, updateData) => {
    const product = await Product.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    if (!product) {
        throw new Error('Không tìm thấy sản phẩm để cập nhật');
    }
    return product;
};

// Xóa Sản phẩm (CRUD - D)
const deleteProduct = async (id) => {
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
        throw new Error('Không tìm thấy sản phẩm để xóa');
    }
    return { message: 'Sản phẩm đã được xóa thành công' };
};

// Logic tạo đánh giá sản phẩm (ADD REVIEW)
const addProductReview = async (productId, userId, rating, comment, userName) => {
    const product = await Product.findById(productId);

    if (!product) {
        throw new Error('Sản phẩm không tồn tại');
    }

    // Kiểm tra xem người dùng đã đánh giá sản phẩm này chưa
    const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === userId.toString()
    );

    if (alreadyReviewed) {
        throw new Error('Bạn đã đánh giá sản phẩm này rồi');
    }

    const review = {
        name: userName,
        rating: Number(rating),
        comment,
        user: userId,
    };

    product.reviews.push(review);
    product.numOfReviews = product.reviews.length;
    
    // Tính lại rating trung bình
    product.averageRating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

    await product.save();
    return product;
};


module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    addProductReview, // <-- Đổi tên từ createProductReview thành addProductReview
};