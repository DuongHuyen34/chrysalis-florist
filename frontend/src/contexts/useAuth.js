// File: src/contexts/useAuth.js

import { useContext } from 'react';
// Import AuthContext từ file Provider (Giả sử file Provider nằm cùng thư mục)
import { AuthContextSt } from './AuthContext'; 

/**
 * Custom Hook để truy cập Context xác thực.
 * @returns {object} Các giá trị: user, isLoggedIn, login, logout, v.v.
 */
export const useAuth = () => {
    const context = useContext(AuthContextSt);
    
    // Kiểm tra để đảm bảo hook được gọi bên trong <AuthProvider>
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    
    return context;
};

