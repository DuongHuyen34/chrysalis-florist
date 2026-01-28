// src/api.js
import axios from "axios";

export const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ========================
// AUTH ROUTES (Xác thực)
// ========================
export const register = (data) => API.post("/auth/register", data);
export const login = (data) => API.post("/auth/login", data);
export const verifyEmail = (data) => API.post("/auth/verify-email", data);
export const forgotPassword = (data) => API.post("/auth/forgot-password", data);
export const resetPassword = (data) => API.post("/auth/reset-password", data);

export const logUserActivity = (actionType, description) => {

    API.post('/logs', { actionType, description }).catch(err => console.error("Log error", err));
};

export const getLogStatistics = () => API.get('/logs/stats');

// ========================
// USER PROFILE (Hồ sơ & Avatar)
// ========================
export const getUserProfile = async () => {
    try {
        const response = await API.get('/user/profile');
        return { success: true, data: response.data.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.message || error.message };
    }
};

export const updateProfile = async (userData) => {
    try {
        const response = await API.put('/user/profile', userData);
        return { success: true, data: response.data.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.message || error.message };
    }
};

export const uploadAvatar = async (file) => {
    try {
        const formData = new FormData();
        formData.append('avatar', file);

        const response = await API.post('/user/avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        
        return { success: true, avatar: response.data.avatar };
    } catch (error) {
        console.error("Lỗi upload:", error);
        return { success: false, error: error.response?.data?.message || "Lỗi upload ảnh" };
    }
};

// ========================
// PRODUCT ROUTES (Sản phẩm)
// ========================

export const getProducts = (params) => API.get("/products", { params });

export const getProductById = (id) => API.get(`/products/${id}`);

export const searchProducts = (query) => API.get("/products", { 
    params: { keyword: query } 
});

export const getFeaturedProducts = () => API.get("/products", { 
    params: { isFeatured: true } 
});

export const getBestSellers = () => API.get("/products", { 
    params: { isBestSeller: true } 
});

export const getRelatedProducts = (productId) => {
    return API.get(`/products/${productId}/related`);
};

export const createProductReview = (productId, reviewData) => {
    return API.post(`/products/${productId}/reviews`, reviewData);
};
// ========================
// CATEGORY ROUTES (Danh mục)
// ========================
export const getCategories = () => API.get("/categories");
export const getProductsByCategory = (categoryId) => API.get(`/products/category/${categoryId}`);

// ========================
// CART ROUTES (Giỏ hàng)
// ========================
export const getCart = () => API.get("/cart");
export const addToCart = (data) => API.post("/cart/add", data);
export const updateCartItem = (itemId, data) => API.put(`/cart/${itemId}`, data);
export const removeFromCart = (itemId) => API.delete(`/cart/${itemId}`);

export const removeCartItems = (productIds) => {
    return API.delete("/cart/remove-multiple", {
        data: { productIds }
    });
};
// ========================
// ORDER ROUTES (Đơn hàng)
// ========================
export const createOrder = (orderData) => API.post("/orders", orderData);
export const getMyOrders = () => API.get("/orders/my-orders");
export const getOrderDetail = (orderId) => API.get(`/orders/${orderId}`);

// ========================
// WISHLIST (Yêu thích)
// ========================
export const getWishlist = () => API.get('/user/wishlist');
export const addToWishlist = (productId) => API.post(`/user/wishlist/${productId}`);
export const removeFromWishlist = (productId) => API.delete(`/user/wishlist/${productId}`);
export const checkWishlistStatus = (productId) => API.get(`/user/check-wishlist/${productId}`);

// ========================
// CONTACT
// ========================
export const sendContactMessage = (data) => API.post("/contact", data);
export default API;