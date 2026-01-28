// server/src/services/cartService.js
const Cart = require('../models/Cart');

// Lấy giỏ hàng của user (Dùng để hiển thị ra Frontend)
const getCart = async (userId) => {
    // Populate để lấy thông tin chi tiết (tên, ảnh, giá) hiển thị cho đẹp
    let cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price image countInStock');
    
    if (!cart) {
        cart = await Cart.create({ user: userId, items: [] });
    }
    return cart;
};

// Thêm/Cập nhật giỏ hàng
const updateCartItem = async (userId, itemData) => {

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
        cart = await Cart.create({ user: userId, items: [] });
    }

    const { productId, name, price, imageUrl, qty } = itemData;
    
    // Tìm xem sản phẩm đã có trong giỏ chưa
    const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);

    if (itemIndex > -1) {
        // TRƯỜNG HỢP 1: Sản phẩm đã có -> Cập nhật số lượng
        cart.items[itemIndex].qty += qty; 
        
        // Cập nhật lại giá/ảnh mới nhất (nếu cần)
        cart.items[itemIndex].price = price;
        cart.items[itemIndex].imageUrl = imageUrl;
    } else {
        // TRƯỜNG HỢP 2: Sản phẩm chưa có -> Thêm mới
        cart.items.push({ product: productId, name, price, imageUrl, qty });
    }

    // Xóa item nếu qty về 0 hoặc nhỏ hơn (Phòng trường hợp cộng trừ bị âm)
    cart.items = cart.items.filter(item => item.qty > 0);
    
    await cart.save();
    return cart;
};

// Xóa nội dung giỏ hàng (Sau khi checkout thành công hoặc xóa từng món)
const removeItemsFromCart = async (userId, productIds) => {
    // Chuyển productIds thành mảng nếu nó là đơn lẻ
    const ids = Array.isArray(productIds) ? productIds : [productIds];

    return await Cart.findOneAndUpdate(
        { user: userId },
        { 
            $pull: { 
                items: { product: { $in: ids } } 
            } 
        },
        { new: true }
    );
};

module.exports = { getCart, updateCartItem, removeItemsFromCart };
