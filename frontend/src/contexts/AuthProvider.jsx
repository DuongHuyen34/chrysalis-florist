// File: src/contexts/AuthProvider.jsx

import React, { useState, useEffect } from 'react';
import { AuthContextSt } from './AuthContext';

// Component Provider chính (chỉ export component này để Fast Refresh hoạt động)
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    // Kiểm tra trạng thái đăng nhập khi component mount (lấy user từ token)
    useEffect(() => {
        const checkAuthStatus = async () => {
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    const response = await fetch('http://localhost:5000/api/user/profile', {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });

                    if (response.ok) {
                        const userData = await response.json();

                        if (userData.avatar && !userData.avatar.startsWith('http')) {
                             // Giả sử API trả về đường dẫn tương đối, thêm Base URL
                             userData.avatar = `http://localhost:5000${userData.avatar}`;
                        }
                        
                        setUser(userData);
                        setIsLoggedIn(true);
                    } else {
                        localStorage.removeItem('token');
                    }
                }
            } catch (error) {
                console.error('Lỗi khi kiểm tra trạng thái đăng nhập:', error);
            } finally {
                setLoading(false);
            }
        };

        checkAuthStatus();
    }, []);

    // ------------------ Các Hàm Logic Xử lý API ------------------

    const login = async (email, password) => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                setUser(data.user);
                setIsLoggedIn(true);
                return { success: true };
            } else {
                const errorData = await response.json();
                return { success: false, error: errorData.message };
            }
        } catch (error) {
            console.error('Lỗi đăng nhập:', error);
            return { success: false, error: 'Lỗi kết nối' };
        }
    };

    const register = async (userData) => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData),
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                setUser(data.user);
                setIsLoggedIn(true);
                return { success: true };
            } else {
                const errorData = await response.json();
                return { success: false, error: errorData.message };
            }
        } catch (error) {
            console.error('Lỗi đăng ký:', error);
            return { success: false, error: 'Lỗi kết nối' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setIsLoggedIn(false);
    };

    const updateUser = (updatedUser) => {
        setUser(updatedUser);
    };

    const updateProfile = async (profileData) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/user/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(profileData)
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data.user);
                return { success: true, user: data.user };
            } else {
                const errorData = await response.json();
                return { success: false, error: errorData.message };
            }
        } catch (error) {
            console.error('Lỗi cập nhật profile:', error);
            return { success: false, error: 'Lỗi kết nối' };
        }
    };

    const uploadAvatar = async (file) => {
        try {
            console.log("Starting avatar upload...", file);

            const token = localStorage.getItem('token');
            const formData = new FormData();
            formData.append('avatar', file);

            const response = await fetch('http://localhost:5000/api/user/avatar', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });

            console.log("Upload response status:", response.status); // Debug

            if (response.ok) {
                const data = await response.json();
                console.log("Upload successful, data:", data); // Debug

                // THÊM BASE URL vào avatar path
                const avatarWithBaseUrl = data.avatar.startsWith('http') 
                    ? data.avatar 
                    : `http://localhost:5000${data.avatar}`;
                
                const updatedUser = {
                    ...data.user,
                    avatar: avatarWithBaseUrl
                };
                
                setUser(updatedUser);
                return { 
                    success: true, 
                    avatar: avatarWithBaseUrl, 
                    user: updatedUser 
                };
            } else {
                const errorData = await response.json();
                console.error("Upload failed:", errorData); // Debug
                return { success: false, error: errorData.message };
            }
        } catch (error) {
            console.error('Lỗi upload avatar:', error);
            return { success: false, error: 'Lỗi kết nối' };
        }
    };

    const value = {
        user,
        isLoggedIn,
        loading,
        login,
        register,
        logout,
        updateUser,
        updateProfile,
        uploadAvatar
    };

    return (
        <AuthContextSt.Provider value={value}>
            {children}
        </AuthContextSt.Provider>
    );
};

