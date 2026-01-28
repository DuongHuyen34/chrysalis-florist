const asyncHandler = require('../middlewares/asyncHandler');
const Cart = require('../models/Cart');
const cartService = require('../services/cartService');
const mongoose = require('mongoose');

exports.getUserCart = asyncHandler(async (req, res) => {
    const cart = await cartService.getCart(req.user._id);
    
    if (!cart) {
        return res.status(200).json({ success: true, data: [] });
    }
    
    res.status(200).json({ success: true, data: cart.items });
});

exports.updateCart = asyncHandler(async (req, res) => {
    const { productId, name, price, imageUrl, qty } = req.body;
    
    if (!productId || !qty) {
        return res.status(400).json({ success: false, message: 'Thiếu thông tin sản phẩm' });
    }

    const cart = await cartService.updateCartItem(req.user._id, { 
        productId, name, price, imageUrl, qty 
    });
    
    res.status(200).json({ success: true, data: cart.items });
});

exports.updateCartItemQty = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { qty } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
        return res.status(404).json({ success: false, message: "Giỏ hàng không tồn tại" });
    }

    const item = cart.items.id(id);

    if (!item) {
        return res.status(404).json({ success: false, message: "Sản phẩm không có trong giỏ" });
    }

    item.qty = Number(qty);
    await cart.save();
    
    res.status(200).json({ success: true, message: "Cập nhật thành công", data: cart.items });
});

exports.removeCartItem = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        return res.status(404).json({ success: false, message: "Giỏ hàng không tồn tại" });
    }

    const newItems = cart.items.filter(item => item._id.toString() !== id);
    cart.items = newItems;
    
    await cart.save();

    return res.status(200).json({ success: true, message: "Đã xóa sản phẩm", data: cart.items });
});

exports.removeMultipleItems = asyncHandler(async (req, res) => {
    const { productIds } = req.body; // Array of product IDs
    
    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
        return res.status(400).json({ 
            success: false, 
            message: 'Vui lòng cung cấp danh sách sản phẩm cần xóa' 
        });
    }

    const cart = await cartService.removeItemsFromCart(req.user._id, productIds);
    
    if (!cart) {
        return res.status(404).json({ success: false, message: 'Giỏ hàng không tồn tại' });
    }
    
    res.status(200).json({ 
        success: true, 
        message: `Đã xóa ${productIds.length} sản phẩm khỏi giỏ hàng`,
        data: cart.items 
    });
});

