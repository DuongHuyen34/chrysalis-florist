// server/src/controllers/productController.js
const productService = require('../services/productService');
const asyncHandler = require('../middlewares/asyncHandler'); 
const Product = require('../models/Product');

// @desc    Tạo Sản phẩm mới
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = asyncHandler(async (req, res) => {
    const product = await productService.createProduct(req.body);
    res.status(201).json({ success: true, data: product });
});

// @desc    Lấy tất cả Sản phẩm
// @route   GET /api/products
// @access  Public
exports.getAllProducts = asyncHandler(async (req, res) => {

    const { keyword, isFeatured, isBestSeller, category } = req.query;

    let query = {};

    if (keyword) {
        query.name = { $regex: keyword, $options: 'i' };
    }

    if (isFeatured === 'true') {
        query.isFeatured = true;
    }
    if (isBestSeller === 'true') {
        query.isBestSeller = true;
    }

    if (category) {
        query.category = category;
    }

    const products = await Product.find(query).populate('category', 'name slug');

    res.status(200).json({ success: true, count: products.length, data: products });
});

// @desc    Lấy chi tiết Sản phẩm
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id)
        .populate('reviews.user', 'name avatar')
        .populate('category', 'name slug')
        .populate('relatedProducts', 'name price imageUrl'); 

    if (product) {
        res.status(200).json({ success: true, data: product });
    } else {
        res.status(404);
        throw new Error('Không tìm thấy sản phẩm');
    }
});

// @desc    Cập nhật Sản phẩm
// @route   PUT /api/products/:id
// @access  Private/Admin
exports.updateProduct = asyncHandler(async (req, res) => {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.status(200).json({ success: true, data: product });
});

// @desc    Xóa Sản phẩm
// @route   DELETE /api/products/:id
// @access  Private/Admin
exports.deleteProduct = asyncHandler(async (req, res) => {
    const result = await productService.deleteProduct(req.params.id);
    res.status(200).json({ success: true, message: result.message });
});

// @desc    Tạo đánh giá mới
// @route   POST /api/products/:id/reviews
// @access  Private
exports.createProductReview = asyncHandler(async (req, res) => {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
        const alreadyReviewed = product.reviews.find(
            (r) => r.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            res.status(400);
            throw new Error('Bạn đã đánh giá sản phẩm này rồi');
        }
        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id,
        };

        product.reviews.push(review);
        product.numOfReviews = product.reviews.length;

        product.averageRating =
            product.reviews.reduce((acc, item) => item.rating + acc, 0) /
            product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Đánh giá đã được thêm' });
    } else {
        res.status(404);
        throw new Error('Không tìm thấy sản phẩm');
    }
});
exports.getRelatedProducts = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    const relatedProducts = await Product.find({
        _id: { $ne: product._id },
        category: product.category,
        stock: { $gt: 0 }
    })
    .limit(4)
    .select('name price imageUrl');
    
    res.json({ success: true, data: relatedProducts });
});