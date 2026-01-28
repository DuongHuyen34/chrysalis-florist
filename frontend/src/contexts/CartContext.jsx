// CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCart } from '../api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]); // Luôn là array rỗng ban đầu

    const fetchCartItems = async () => {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const response = await getCart();
                // ĐẢM BẢO luôn là array
                const items = response.data || [];
                setCartItems(Array.isArray(items) ? items : []);
            } else {
                setCartItems([]);
            }
        } catch (error) {
            console.error("Lỗi tải giỏ hàng:", error);
            setCartItems([]); // Luôn set là array rỗng khi lỗi
        }
    };

    // HÀM XÓA SẢN PHẨM ĐÃ MUA (CHỈ TRÊN FE)
    const removePurchasedItems = (productIds) => {
        try {
            // ĐẢM BẢO cartItems là array trước khi filter
            if (!Array.isArray(cartItems)) {
                console.error("cartItems không phải array:", cartItems);
                setCartItems([]);
                return;
            }
            
            // Filter ra những sản phẩm CHƯA mua
            const remainingItems = cartItems.filter(item => {
                if (!item) return false;
                
                // Xác định ID sản phẩm từ nhiều trường có thể có
                const itemProductId = item.product?._id || 
                                    item.product || 
                                    item.productId || 
                                    item._id;
                
                // Kiểm tra nếu itemProductId là string/ObjectId hợp lệ
                if (!itemProductId) return true;
                
                // So sánh với danh sách cần xóa
                const stringProductIds = productIds.map(id => id?.toString());
                const shouldKeep = !stringProductIds.includes(itemProductId.toString());
                
                return shouldKeep;
            });
            
            setCartItems(remainingItems);
            console.log("✅ Đã xóa sản phẩm khỏi FE:", productIds);
            
        } catch (error) {
            console.error("Lỗi xóa sản phẩm:", error);
            setCartItems([]); // Reset về array rỗng nếu lỗi
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

    return (
        <CartContext.Provider value={{ 
            cartItems, 
            setCartItems, 
            fetchCartItems,
            removePurchasedItems
        }}>
            {children}
        </CartContext.Provider>
    );
};