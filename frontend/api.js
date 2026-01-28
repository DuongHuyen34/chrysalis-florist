// src/api.js
import axios from "axios";

// 🔗 Cấu hình base URL backend
// LƯU Ý: Đổi thành cổng 5000 để khớp với server.js
export const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  withCredentials: true,
});

// INTERCEPTOR: Tự động đính kèm token vào mọi request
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

// ========================
// 👤 USER PROFILE (Hồ sơ & Avatar)
// ========================

// --- USER APIs ---
export const getUserProfile = async () => {
    try {
        const response = await API.get('/auth/me');
        return { success: true, data: response.data.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.message || error.message };
    }
};

export const updateProfile = async (userData) => {
    try {
        const response = await API.put('/auth/me', userData);
        return { success: true, data: response.data.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.message || error.message };
    }
};

// --- UPLOAD ẢNH (Giả lập hoặc cần route riêng) ---
export const uploadAvatar = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file); // Key 'file' phải khớp với upload.single('file') ở Backend

        const response = await API.post('/auth/upload-avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data', // Bắt buộc dòng này khi gửi file
            },
        });
        
        // Backend trả về: { success: true, avatar: "http://..." }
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
export const searchProducts = (query) => API.get(`/products/search?q=${query}`);
export const getFeaturedProducts = () => API.get("/products", { params: { featured: true } });
export const getBestSellers = () => API.get("/products/best-sellers");
export const getRelatedProducts = (id) => API.get(`/products/${id}/related`);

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

// ========================
// ORDER ROUTES (Đơn hàng)
// ========================
export const createOrder = (orderData) => API.post("/orders", orderData);
export const getMyOrders = () => API.get("/orders/myorders");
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