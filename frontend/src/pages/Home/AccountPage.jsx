// import React, { useState, useRef, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/useAuth';
// import { updateProfile, uploadAvatar, getMyOrders } from '../../api';
// import Footer from "../Layout/Footer";
// import './AccountPage.css';
// import Bg_account from '../../assets/flowers/orchid.jpg'; 
// import User_img from '../../assets/User.png';

// import { VscAccount, VscSignOut } from "react-icons/vsc";
// import { FaClipboardList, FaBoxOpen, FaShippingFast, FaCheckCircle, FaTimesCircle, FaSearch } from "react-icons/fa";

// function AccountPage() {
//     const navigate = useNavigate();
//     const { user, isLoggedIn, logout } = useAuth();
//     const fileInputRef = useRef(null);

//     const [orders, setOrders] = useState([]);
//     const [loadingOrders, setLoadingOrders] = useState(false);
//     const [activeSection, setActiveSection] = useState('profile');
//     const [activeOrderTab, setActiveOrderTab] = useState('all');
    
//     const [userData, setUserData] = useState({
//         username: '',
//         name: '',
//         email: '',
//         gender: 'Nam',
//         birthday: ''
//     });

//     const [avatar, setAvatar] = useState(User_img);
//     const [isLoading, setIsLoading] = useState(false);

//     // Load user data khi component mount
//     useEffect(() => {
//         if (user) {
//             setUserData({
//                 username: user.username || '',
//                 name: user.name || user.fullName || '',
//                 email: user.email || '',
//                 gender: user.gender || 'Nam',
//                 birthday: user.birthday || ''
//             });
//             setAvatar(user.avatar || User_img);
//         }
//     }, [user]);

//     // Redirect nếu chưa đăng nhập
//     useEffect(() => {
//         if (!isLoggedIn) {
//             navigate('/');
//         }
//     }, [isLoggedIn, navigate]);

//     // --- LOGIC LẤY ĐƠN HÀNG ---
//     const fetchOrders = useCallback(async () => {
//         if (!isLoggedIn) return;
//         setLoadingOrders(true);
//         try {
//             // Gọi API lấy lịch sử đơn hàng
//             const res = await getMyOrders(); 
//             if (res.data && res.data.success) {
//                 setOrders(res.data.data);
//             } else {
//                 // Dữ liệu giả lập nếu API chưa có data để bạn test giao diện
//                 setOrders([
//                     {
//                         _id: 'DH00123',
//                         date: '2023-10-20',
//                         total: 550000,
//                         status: 'Pending',
//                         items: [
//                             { name: 'Bó Hoa Hồng Đỏ', qty: 1, price: 350000, image: 'https://via.placeholder.com/50' },
//                             { name: 'Thiệp Chúc Mừng', qty: 1, price: 20000, image: 'https://via.placeholder.com/50' }
//                         ]
//                     },
//                     {
//                         _id: 'DH00124',
//                         date: '2023-10-15',
//                         total: 1200000,
//                         status: 'Completed',
//                         items: [
//                             { name: 'Chậu Lan Hồ Điệp', qty: 1, price: 1200000, image: 'https://via.placeholder.com/50' }
//                         ]
//                     }
//                 ]);
//             }
//         } catch (error) {
//             console.error("Lỗi lấy đơn hàng:", error);
//         } finally {
//             setLoadingOrders(false);
//         }
//     }, [isLoggedIn]);

//     // Gọi API khi chuyển sang tab Orders
//     useEffect(() => {
//         if (activeSection === 'orders') {
//             fetchOrders();
//         }
//     }, [activeSection, fetchOrders]);

//     // --- HANDLERS ---
//     const handleMenuClick = (menuItem) => {
//         if (menuItem === 'logout') {
//             logout();
//             navigate('/');
//         } else {
//             setActiveSection(menuItem);
//         }
//     };

//     const handleInputChange = (field, value) => {
//         setUserData(prev => ({ ...prev, [field]: value }));
//     };

//     // Hàm lọc đơn hàng theo tab
//     const getFilteredOrders = () => {
//         if (activeOrderTab === 'all') return orders;
//         // Map tab status với status trong DB (cần chuẩn hóa lowercase/uppercase tùy backend)
//         return orders.filter(order => order.status?.toLowerCase() === activeOrderTab);
//     };

//     // Render nội dung Lịch sử đơn hàng
//     const renderOrderHistory = () => {
//         const orderTabs = [
//             { key: 'all', label: 'Tất cả', icon: <FaClipboardList /> },
//             { key: 'pending', label: 'Chờ xác nhận', icon: <FaBoxOpen /> }, // Hoặc Processing
//             { key: 'shipping', label: 'Đang giao', icon: <FaShippingFast /> },
//             { key: 'completed', label: 'Hoàn thành', icon: <FaCheckCircle /> },
//             { key: 'cancelled', label: 'Đã hủy', icon: <FaTimesCircle /> },
//         ];

//         const filteredOrders = getFilteredOrders();

//         return (
//             <div className="acp-library-content"> 
//                 {/* THANH TAB TRẠNG THÁI */}
//                 <div className="acp-library-tabs">
//                     {orderTabs.map((tab) => (
//                         <button
//                             key={tab.key}
//                             className={`acp-library-tab-btn ${activeOrderTab === tab.key ? 'acp-tab-active' : ''}`}
//                             onClick={() => setActiveOrderTab(tab.key)}
//                         >
//                             <span className="acp-tab-icon">{tab.icon}</span>
//                             {tab.label}
//                         </button>
//                     ))}
//                 </div>
                
//                 <div className="acp-content-divider"></div>

//                 {/* DANH SÁCH ĐƠN HÀNG */}
//                 {loadingOrders ? (
//                     <p>Đang tải đơn hàng...</p>
//                 ) : (
//                     <div className="acp-orders-list">
//                         {filteredOrders.length > 0 ? (
//                             filteredOrders.map((order) => (
//                                 <div key={order._id} className="acp-order-card">
//                                     <div className="acp-order-header">
//                                         <div>
//                                             <span className="acp-order-id">Đơn hàng #{order._id}</span>
//                                             <span className="acp-order-date"> | {new Date(order.date || order.createdAt).toLocaleDateString('vi-VN')}</span>
//                                         </div>
//                                         <span className={`acp-status-badge status-${order.status?.toLowerCase()}`}>
//                                             {order.status === 'Pending' ? 'Chờ xác nhận' : 
//                                              order.status === 'Shipping' ? 'Đang giao' : 
//                                              order.status === 'Completed' ? 'Giao thành công' : 
//                                              order.status === 'Cancelled' ? 'Đã hủy' : order.status}
//                                         </span>
//                                     </div>

//                                     <div className="acp-order-body">
//                                         {order.items?.map((item, index) => (
//                                             <div key={index} className="acp-order-item">
//                                                 <img src={item.image || "https://via.placeholder.com/60"} alt={item.name} />
//                                                 <div className="acp-item-info">
//                                                     <h4>{item.name}</h4>
//                                                     <p>x{item.qty}</p>
//                                                 </div>
//                                                 <div className="acp-item-price">
//                                                     {(item.price || 0).toLocaleString()}đ
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>

//                                     <div className="acp-order-footer">
//                                         <div className="acp-total-money">
//                                             Tổng tiền: <span>{(order.total || order.totalPrice).toLocaleString()}đ</span>
//                                         </div>
//                                         <div className="acp-order-actions">
//                                             {order.status === 'Completed' && <button className="btn-reorder">Mua lại</button>}
//                                             <button className="btn-detail" onClick={() => alert(`Xem chi tiết ${order._id}`)}>Xem chi tiết</button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))
//                         ) : (
//                             <div className="acp-empty-orders">
//                                 <FaBoxOpen size={50} color="#ccc" />
//                                 <p>Chưa có đơn hàng nào ở mục này.</p>
//                             </div>
//                         )}
//                     </div>
//                 )}
//             </div>
//         );
//     };

//     const handleAvatarChange = async (event) => {
//         const file = event.target.files[0];
//         if (file) {
//             console.log("Selected file:", file); // Debug

//             if (!file.type.startsWith('image/')) {
//                 alert('Vui lòng chọn file ảnh!');
//                 return;
//             }

//             if (file.size > 5 * 1024 * 1024) {
//                 alert('Kích thước ảnh không được vượt quá 5MB!');
//                 return;
//             }

//             setIsLoading(true);
//             const result = await uploadAvatar(file);

//             console.log("Upload result:", result); // Debug

//             if (result.success) {
//                 setAvatar(result.avatar);
//                 alert('Avatar đã được cập nhật!');
//             } else {
//                 alert(`Lỗi: ${result.error}`);
//             }
//             setIsLoading(false);
//         }
//     };

//     const handleChangeAvatarClick = () => {
//         fileInputRef.current?.click();
//     };

//     const handleSubmit = async () => {
//         setIsLoading(true);
//         const result = await updateProfile(userData);
//         if (result.success) {
//             alert('Cập nhật hồ sơ thành công!');
//         } else {
//             alert(`Lỗi: ${result.error}`);
//         }
//         setIsLoading(false);
//     };

//     const handleCancel = () => {
//         // Reset form về dữ liệu gốc từ user
//         if (user) {
//             setUserData({
//                 username: user.username || '',
//                 name: user.name || user.fullName || '',
//                 email: user.email || '',
//                 gender: user.gender || 'Nam',
//                 birthday: user.birthday || ''
//             });
//             setAvatar(user.avatar || User_img);
//         }
//     };
    
//     const handleLogout = () => {
//         logout();
//         navigate('/');
//     };

//     if (!isLoggedIn) {
//         return null;
//     }

//     return (
//         <div className='acp-container'>
//             <div className="acp-username-page">
//                 <div className="acp-nav">
//                     <img src={Bg_account} alt="Nền trang" className="acp-nav-background" />
//                     <div className="acp-content">
//                         <div className="acp-avatar-container">
//                             <img 
//                                 src={avatar} 
//                                 alt="user" 
//                                 className="acp-user-avatar" 
//                                 onError={(e) => {
//                                     console.error("Image load error:", avatar);
//                                     e.target.src = User_img;
//                                 }}
//                             />
//                             <h1>{userData.username || userData.name || 'USERNAME'}</h1>
//                             <button 
//                                 type="button" 
//                                 className="acp-change-avatar-btn"
//                                 onClick={handleChangeAvatarClick}
//                                 disabled={isLoading}
//                             >
//                                 {isLoading ? 'Đang tải...' : 'Thay ảnh'}
//                             </button>
//                             <input 
//                                 type="file" 
//                                 ref={fileInputRef}
//                                 onChange={handleAvatarChange}
//                                 accept="image/*"
//                                 style={{ display: 'none' }}
//                             />
//                         </div>
//                     </div>
//                 </div>

//                 {/* Main Content */}
//                 <div className="acp-account-container">
//                     <div className="acp-sidebar">
//                         <h1 className="acp-sidebar-title">TÀI KHOẢN</h1>
//                         <ul className="acp-sidebar-menu">
//                             <li 
//                                 className={`acp-menu-item ${activeSection === 'profile' ? 'acp-active' : ''}`}
//                                 onClick={() => handleMenuClick('profile')}
//                             >
//                                 <span className="acp-menu-icon">
//                                     <VscAccount />
//                                 </span>
//                                 Thông tin tài khoản
//                             </li>
//                             <li 
//                                 className={`acp-menu-item ${activeSection === 'orders' ? 'acp-active' : ''}`} 
//                                 onClick={() => handleMenuClick('orders')}
//                             >
//                                 <span className="acp-menu-icon"><FaClipboardList /></span> Lịch sử đơn hàng
//                             </li>
//                             <li className="acp-menu-item" onClick={() => handleMenuClick('logout')}>
//                                 <span className="acp-menu-icon">
//                                     <VscSignOut />
//                                 </span>
//                                 Đăng xuất
//                             </li>
//                         </ul>
                        
//                     </div>

//                     <div className="acp-divider"></div>

//                     {/* Main Content Form */}
//                     <div className="acp-main-content">
//                         {activeSection === 'orders' ? (
//                             renderOrderHistory()
//                         ) : (
//                             <form className="acp-profile-form">
//                                 <div className="acp-form-group">
//                                     <label htmlFor="username">Tên đăng nhập</label>
//                                     <input 
//                                         type="text" 
//                                         id="username" 
//                                         placeholder="Tên đăng nhập"
//                                         className='acp-input'
//                                         value={userData.username}
//                                         onChange={(e) => handleInputChange('username', e.target.value)}
//                                     />
//                                 </div>

//                                 <div className="acp-form-group">
//                                     <label htmlFor="name">Họ và Tên</label>
//                                     <input 
//                                         type="text" 
//                                         id="name" 
//                                         placeholder="Tên"
//                                         className='acp-input'
//                                         value={userData.name}
//                                         onChange={(e) => handleInputChange('name', e.target.value)}
//                                     />
//                                 </div>

//                                 <div className="acp-form-group">
//                                     <label htmlFor="email">Email</label>
//                                     <input 
//                                         type="email" 
//                                         id="email" 
//                                         placeholder="Email"
//                                         className='acp-input'
//                                         value={userData.email}
//                                         onChange={(e) => handleInputChange('email', e.target.value)}
//                                         disabled
//                                     />
//                                 </div>

//                                 <div className="acp-form-group acp-gender-group">
//                                     <label>Giới tính</label>
//                                     <div className="acp-gender-options">
//                                         <label className="acp-gender-option">
//                                             <input 
//                                                 type="radio" 
//                                                 id="male" 
//                                                 name="gender" 
//                                                 value="Nam"
//                                                 checked={userData.gender === 'Nam'}
//                                                 onChange={(e) => handleInputChange('gender', e.target.value)}
//                                             />
//                                             Nam
//                                         </label>
//                                         <label className="acp-gender-option">
//                                             <input 
//                                                 type="radio" 
//                                                 id="female" 
//                                                 name="gender" 
//                                                 value="Nữ"
//                                                 checked={userData.gender === 'Nữ'}
//                                                 onChange={(e) => handleInputChange('gender', e.target.value)}
//                                             />
//                                             Nữ
//                                         </label>
//                                     </div>
//                                 </div>

//                                 <div className="acp-form-group">
//                                     <label htmlFor="birthday">Ngày sinh</label>
//                                     <input 
//                                         type="text" 
//                                         id="birthday" 
//                                         placeholder="dd/mm/yy"
//                                         className='acp-input'
//                                         value={userData.birthday}
//                                         onChange={(e) => handleInputChange('birthday', e.target.value)}
//                                     />
//                                 </div>

//                                 <div className="acp-form-group acp-button-group">
//                                     <button 
//                                         type="button" 
//                                         className="acp-cancel-btn" 
//                                         onClick={handleCancel}
//                                         disabled={isLoading}
//                                     >
//                                         Hủy
//                                     </button>
//                                     <button 
//                                         type="button" 
//                                         className="acp-submit-btn" 
//                                         onClick={handleSubmit}
//                                         disabled={isLoading}
//                                     >
//                                         {isLoading ? 'Đang cập nhật...' : 'Cập nhật hồ sơ'}
//                                     </button>
//                                 </div>
//                             </form>
//                         )}
//                     </div>
//                 </div>
//             </div>
//             <Footer />
//         </div>
//     );
// }

// export default AccountPage;

// import React, { useState, useRef, useEffect, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/useAuth';
// // Đảm bảo đường dẫn import đúng tới file api.js của bạn
// import { updateProfile, uploadAvatar, getMyOrders, getUserProfile } from '../../api'; 

// import Footer from "../Layout/Footer";
// import './AccountPage.css';
// import Bg_account from '../../assets/flowers/orchid.jpg'; 
// import User_img from '../../assets/User.png';

// // Import Icons
// import { VscAccount, VscSignOut } from "react-icons/vsc";
// import { FaClipboardList, FaBoxOpen, FaShippingFast, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
// const BE_URL = 'http://localhost:5000';

// // 1. Chuyển từ Database (ISO) -> Hiển thị (dd/mm/yyyy)
// const formatDate = (dateString) => {
//     if (!dateString) return '';
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return dateString; 

//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}/${month}/${year}`;
// };

// // 2. Chuyển từ Input (dd/mm/yyyy) -> Database (ISO)
// const parseDate = (dateString) => {
//     if (!dateString) return null;
//     const parts = dateString.split('/');
//     if (parts.length !== 3) return null;

//     const day = parseInt(parts[0], 10);
//     const month = parseInt(parts[1], 10) - 1; 
//     const year = parseInt(parts[2], 10);

//     const date = new Date(year, month, day);
//     if (isNaN(date.getTime())) return null;
//     return date.toISOString(); 
// };

// // ------------------------------------

// function AccountPage() {
//     const navigate = useNavigate();
//     const { isLoggedIn, logout } = useAuth();
//     const fileInputRef = useRef(null);

//     // --- STATES ---
//     const [activeSection, setActiveSection] = useState('profile'); // profile | orders
//     const [activeOrderTab, setActiveOrderTab] = useState('all');
    
//     // State đơn hàng
//     const [orders, setOrders] = useState([]);
//     const [loadingOrders, setLoadingOrders] = useState(false);

//     // State thông tin User
//     const [userData, setUserData] = useState({
//         username: '',
//         name: '',
//         email: '',
//         gender: 'Nam',
//         birthday: ''
//     });
//     const [avatar, setAvatar] = useState(User_img);
//     const [isUpdating, setIsUpdating] = useState(false); // Dùng chung cho loading update profile/avatar

//     // --- 1. LẤY THÔNG TIN USER ---
//     useEffect(() => {
//         const fetchUserData = async () => {
//             if (!isLoggedIn) {
//                 navigate('/');
//                 return;
//             }
//             try {
//                 const response = await getUserProfile();
                
//                 // --- BƯỚC 1: LOG KIỂM TRA DỮ LIỆU GỐC ---
//                 console.log("🔥 API Response User:", response);

//                 // Xử lý linh hoạt: Lấy data từ axios response hoặc lấy trực tiếp
//                 const apiResponse = response.data ? response.data : response;

//                 if (apiResponse.success && apiResponse.data) {
//                     const u = apiResponse.data;
                    
//                     // Map dữ liệu vào State
//                     setUserData({
//                         // Backend của bạn dùng 'name' cho tên hiển thị, không phải 'username'
//                         username: u.name || u.email.split('@')[0], 
//                         name: u.name || '', 
//                         email: u.email || '',
//                         gender: u.gender === 'female' || u.gender === 'Nữ' ? 'Nữ' : 'Nam',
//                         // Chuyển đổi ngày sinh ISO sang dd/mm/yyyy
//                         birthday: u.birthday ? formatDate(u.birthday) : ''
//                     });

//                     if (u.avatar) {
//                         const avatarUrl = u.avatar.startsWith('http') ? u.avatar : `${BE_URL}${u.avatar}`;
//                         setAvatar(`${avatarUrl}?t=${new Date().getTime()}`);
//                     }
//                 }
//             } catch (error) {
//                 console.error("Lỗi lấy thông tin:", error);
//             }
//         };
//         fetchUserData();
//     }, [isLoggedIn, navigate]);

//     // --- 2. LẤY DANH SÁCH ĐƠN HÀNG (QUAN TRỌNG) ---
//     const fetchOrdersData = useCallback(async () => {
//         if (!isLoggedIn) return;
//         setLoadingOrders(true);
//         try {
//             // Gọi API
//             const response = await getMyOrders();
            
//             // LOG DEBUG: Kiểm tra dữ liệu thực tế
//             console.log("Full Axios Response:", response);
            
//             // Xử lý cấu trúc lồng nhau: Axios Wrap -> Backend Object -> Data Array
//             const backendResponse = response.data; // { success: true, data: [...] }

//             if (backendResponse && backendResponse.success) {
//                 // Đảm bảo luôn set là mảng
//                 setOrders(Array.isArray(backendResponse.data) ? backendResponse.data : []);
//             } else {
//                 setOrders([]);
//             }
//         } catch (error) {
//             console.error("Lỗi tải đơn hàng:", error);
//             setOrders([]);
//         } finally {
//             setLoadingOrders(false);
//         }
//     }, [isLoggedIn]);

//     // Gọi API đơn hàng khi chuyển sang tab 'orders'
//     useEffect(() => {
//         if (activeSection === 'orders') {
//             fetchOrdersData();
//         }
//     }, [activeSection, fetchOrdersData]);

//     // --- HANDLERS ---

//     const handleMenuClick = (menuItem) => {
//         if (menuItem === 'logout') {
//             logout();
//             navigate('/');
//         } else {
//             setActiveSection(menuItem);
//         }
//     };

//     const handleInputChange = (field, value) => {
//         setUserData(prev => ({ ...prev, [field]: value }));
//     };

//     // Lọc đơn hàng theo Tab
//     const getFilteredOrders = () => {
//         if (!orders || orders.length === 0) return [];
//         if (activeOrderTab === 'all') return orders;
        
//         return orders.filter(order => {
//             const status = order.status ? order.status.toLowerCase() : '';
//             switch (activeOrderTab) {
//                 case 'pending': 
//                     return status.includes('awaiting') || status.includes('processing') || status.includes('pending');
//                 case 'shipping': 
//                     return status.includes('shipped') || status.includes('shipping');
//                 case 'completed': 
//                     return status.includes('delivered') || status.includes('completed');
//                 case 'cancelled': 
//                     return status.includes('cancelled');
//                 default: 
//                     return false;
//             }
//         });
//     };

//     const handleAvatarChange = async (event) => {
//         const file = event.target.files[0];
//         if (file) {
//             setIsUpdating(true);
//             try {
//                 const response = await uploadAvatar(file);
//                 // Lưu ý: api upload có thể trả về cấu trúc khác, cần check kỹ api.js
//                 // Giả sử response trả về { success: true, avatar: "url..." }
//                 // Hoặc nếu dùng axios thì check response.data
//                 const resData = response.data || response; 

//                 if (resData.success) {
//                     setAvatar(`${resData.avatar}?t=${new Date().getTime()}`);
//                     alert('Cập nhật ảnh đại diện thành công!');
//                 } else {
//                     alert('Lỗi upload ảnh!');
//                 }
//             } catch (error) {
//                 console.error(error);
//                 alert('Có lỗi xảy ra khi upload ảnh.');
//             } finally {
//                 setIsUpdating(false);
//             }
//         }
//     };

//     const handleUpdateProfile = async () => {
//         setIsUpdating(true);
//         try {
//             const standardBirthday = parseDate(userData.birthday);
//             const payload = {
//                 name: userData.name,
//                 gender: userData.gender,
//                 birthday: standardBirthday
//             };

//             const response = await updateProfile(payload);
//             const resData = response.data || response;

//             if (resData.success) {
//                 alert('Cập nhật hồ sơ thành công!');
//             } else {
//                 alert(`Lỗi: ${resData.error || 'Không thể cập nhật'}`);
//             }
//         } catch (error) {
//             alert('Lỗi kết nối server.');
//         } finally {
//             setIsUpdating(false);
//         }
//     };
//     // Hàm reset form về dữ liệu gốc từ Server
//         const handleCancel = async () => {
//             // Gọi lại logic lấy thông tin như lúc mới vào trang
//             const fetchUserData = async () => {
//                 try {
//                     setIsUpdating(true); // Hiện loading
//                     const response = await getUserProfile();
//                     const resData = response.data;

//                     if (resData && resData.success && resData.data) {
//                         const u = resData.data;
//                         // Chuẩn hóa giới tính
//                         let genderValue = 'Nam';
//                         if (u.gender && (u.gender.toLowerCase() === 'nữ' || u.gender.toLowerCase() === 'female')) {
//                             genderValue = 'Nữ';
//                         }

//                         setUserData({
//                             username: u.username || u.name,
//                             name: u.name || '',
//                             email: u.email || '',
//                             gender: genderValue,
//                             birthday: u.birthday ? formatDate(u.birthday) : ''
//                         });

//                         // Xử lý Avatar (có thêm BE_URL)
//                         if (u.avatar) {
//                             const avatarUrl = u.avatar.startsWith('http') ? u.avatar : `${BE_URL}${u.avatar}`;
//                             setAvatar(`${avatarUrl}?t=${new Date().getTime()}`);
//                         }
//                     }
//                 } catch (error) {
//                     console.error("Lỗi tải lại thông tin:", error);
//                 } finally {
//                     setIsUpdating(false);
//                 }
//             };
//             fetchUserData();
//         };
//     // --- RENDER CONTENT ---

//     const renderOrderHistory = () => {
//         const orderTabs = [
//             { key: 'all', label: 'Tất cả', icon: <FaClipboardList /> },
//             { key: 'pending', label: 'Chờ xác nhận', icon: <FaBoxOpen /> },
//             { key: 'shipping', label: 'Đang giao', icon: <FaShippingFast /> },
//             { key: 'completed', label: 'Hoàn thành', icon: <FaCheckCircle /> },
//             { key: 'cancelled', label: 'Đã hủy', icon: <FaTimesCircle /> },
//         ];

//         const filteredList = getFilteredOrders();

//         return (
//             <div className="acp-library-content"> 
//                 {/* Tabs */}
//                 <div className="acp-library-tabs">
//                     {orderTabs.map((tab) => (
//                         <button
//                             key={tab.key}
//                             className={`acp-library-tab-btn ${activeOrderTab === tab.key ? 'acp-tab-active' : ''}`}
//                             onClick={() => setActiveOrderTab(tab.key)}
//                         >
//                             <span className="acp-tab-icon">{tab.icon}</span>
//                             {tab.label}
//                         </button>
//                     ))}
//                 </div>
                
//                 <div className="acp-content-divider"></div>

//                 {loadingOrders ? (
//                     <div className="acp-loading">Đang tải danh sách đơn hàng...</div>
//                 ) : (
//                     <div className="acp-orders-list">
//                         {filteredList.length > 0 ? (
//                             filteredList.map((order) => {
//                                 // Tạo class CSS an toàn cho status (lowercase + replace space)
//                                 const safeStatus = order.status ? order.status.toLowerCase().replace(/\s+/g, '-') : 'unknown';
                                
//                                 return (
//                                     <div key={order._id} className="acp-order-card">
//                                         {/* Header Đơn Hàng */}
//                                         <div className="acp-card-header">
//                                             <div className="acp-header-left">
//                                                 <span className="acp-id">#{order._id.slice(-8).toUpperCase()}</span>
//                                                 <span className="acp-date">
//                                                     {new Date(order.createdAt).toLocaleDateString('vi-VN')}
//                                                 </span>
//                                             </div>
//                                             <div className={`acp-status-badge status-${safeStatus}`}>
//                                                 {order.status}
//                                             </div>
//                                         </div>

//                                         {/* Body Danh sách sản phẩm */}
//                                         <div className="acp-card-body">
//                                             {order.orderItems && order.orderItems.map((item, idx) => (
//                                                 <div key={idx} className="acp-item-row">
//                                                     <div className="acp-item-img-wrapper">
//                                                         <img 
//                                                             src={(() => {
//                                                                 // Ưu tiên 1: Ảnh lưu cứng trong Order Item (Snapshot)
//                                                                 let img = item.imageUrl;

//                                                                 // Ưu tiên 2: Ảnh từ thông tin sản phẩm gốc (qua populate)
//                                                                 if (!img && item.product && typeof item.product === 'object') {
//                                                                     img = item.product.imageUrl;
//                                                                 }

//                                                                 // Nếu không có ảnh -> Dùng ảnh mặc định
//                                                                 if (!img) return User_img;

//                                                                 // Xử lý đường dẫn
//                                                                 if (img.startsWith('http')) return img;
                                                                
//                                                                 // Fix lỗi đường dẫn Windows (\ -> /) và nối BE_URL
//                                                                 const cleanPath = img.replace(/\\/g, "/");
//                                                                 const finalPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
//                                                                 return `${BE_URL}${finalPath}`;
//                                                             })()}
                                                            
//                                                             alt={item.name}
//                                                             className="acp-item-img"
//                                                             onError={(e) => { e.target.src = User_img; }}
//                                                         />
//                                                         <span className="acp-item-qty">x{item.qty}</span>
//                                                     </div>
//                                                     <div className="acp-item-details">
//                                                         <h4 className="acp-item-name">{item.name}</h4>
//                                                     </div>
//                                                     <div className="acp-item-price">
//                                                         {(item.price || 0).toLocaleString()}₫
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>

//                                         {/* Footer Tổng tiền & Button */}
//                                         <div className="acp-card-footer">
//                                             <div className="acp-total-section">
//                                                 <span>Thành tiền:</span>
//                                                 <span className="acp-total-price">
//                                                     {(order.totalPrice || 0).toLocaleString()}₫
//                                                 </span>
//                                             </div>
//                                             <div className="acp-action-buttons">
//                                                  {/* Logic ẩn hiện nút hủy */}
//                                                 {(safeStatus === 'awaiting-payment' || safeStatus === 'processing') && (
//                                                     <button className="btn-outlined-danger">Hủy đơn</button>
//                                                 )}
//                                                 <button className="btn-primary-solid">Xem chi tiết</button>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 );
//                             })
//                         ) : (
//                             <div className="acp-empty-orders">
//                                 <FaBoxOpen size={50} color="#ccc" />
//                                 <p>Chưa có đơn hàng nào.</p>
//                             </div>
//                         )}
//                     </div>
//                 )}
//             </div>
//         );
//     };

//     if (!isLoggedIn) return null;

//     return (
//         <div className='acp-container'>
//             <div className="acp-username-page">
//                 {/* --- TOP BANNER --- */}
//                 <div className="acp-nav">
//                     <img src={Bg_account} alt="Background" className="acp-nav-background" />
//                     <div className="acp-content">
//                         <div className="acp-avatar-container">
//                             <img 
//                                 src={avatar} 
//                                 alt="user" 
//                                 className="acp-user-avatar" 
//                                 onError={(e) => e.target.src = User_img}
//                             />
//                             <h1>{userData.username}</h1>
//                             <button 
//                                 type="button" 
//                                 className="acp-change-avatar-btn"
//                                 onClick={() => fileInputRef.current?.click()}
//                                 disabled={isUpdating}
//                             >
//                                 {isUpdating ? 'Đang xử lý...' : 'Thay ảnh'}
//                             </button>
//                             <input 
//                                 type="file" 
//                                 ref={fileInputRef}
//                                 onChange={handleAvatarChange}
//                                 accept="image/*"
//                                 style={{ display: 'none' }}
//                             />
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- MAIN LAYOUT --- */}
//                 <div className="acp-account-container">
//                     {/* SIDEBAR */}
//                     <div className="acp-sidebar">
//                         <h1 className="acp-sidebar-title">TÀI KHOẢN</h1>
//                         <ul className="acp-sidebar-menu">
//                             <li 
//                                 className={`acp-menu-item ${activeSection === 'profile' ? 'acp-active' : ''}`}
//                                 onClick={() => handleMenuClick('profile')}
//                             >
//                                 <span className="acp-menu-icon"><VscAccount /></span> Thông tin tài khoản
//                             </li>
//                             <li 
//                                 className={`acp-menu-item ${activeSection === 'orders' ? 'acp-active' : ''}`} 
//                                 onClick={() => handleMenuClick('orders')}
//                             >
//                                 <span className="acp-menu-icon"><FaClipboardList /></span> Lịch sử đơn hàng
//                             </li>
//                             <li className="acp-menu-item" onClick={() => handleMenuClick('logout')}>
//                                 <span className="acp-menu-icon"><VscSignOut /></span> Đăng xuất
//                             </li>
//                         </ul>
//                     </div>

//                     <div className="acp-divider"></div>

//                     {/* MAIN CONTENT AREA */}
//                     <div className="acp-main-content">
//                         {activeSection === 'orders' ? (
//                             renderOrderHistory()
//                         ) : (
//                             <form className="acp-profile-form">
//                                 {/* Form Info */}
//                                 <div className="acp-form-group">
//                                     <label>Tên đăng nhập</label>
//                                     <input type="text" className='acp-input' value={userData.username} disabled />
//                                 </div>

//                                 <div className="acp-form-group">
//                                     <label>Họ và Tên</label>
//                                     <input 
//                                         type="text" 
//                                         className='acp-input' 
//                                         value={userData.name}
//                                         onChange={(e) => handleInputChange('name', e.target.value)}
//                                     />
//                                 </div>

//                                 <div className="acp-form-group">
//                                     <label>Email</label>
//                                     <input type="email" className='acp-input' value={userData.email} disabled />
//                                 </div>

//                                 <div className="acp-form-group acp-gender-group">
//                                     <label>Giới tính</label>
//                                     <div className="acp-gender-options">
//                                         <label className="acp-gender-option">
//                                             <input 
//                                                 type="radio" name="gender" value="Nam"
//                                                 checked={userData.gender === 'Nam'}
//                                                 onChange={(e) => handleInputChange('gender', e.target.value)}
//                                             /> Nam
//                                         </label>
//                                         <label className="acp-gender-option">
//                                             <input 
//                                                 type="radio" name="gender" value="Nữ"
//                                                 checked={userData.gender === 'Nữ'}
//                                                 onChange={(e) => handleInputChange('gender', e.target.value)}
//                                             /> Nữ
//                                         </label>
//                                     </div>
//                                 </div>

//                                 <div className="acp-form-group">
//                                     <label>Ngày sinh (dd/mm/yyyy)</label>
//                                     <input 
//                                         type="text" 
//                                         placeholder="Ví dụ: 01/12/2000"
//                                         className='acp-input' 
//                                         value={userData.birthday}
//                                         onChange={(e) => handleInputChange('birthday', e.target.value)}
//                                     />
//                                 </div>

//                                 <div className="acp-form-group acp-button-group">
//                                {/* Nút Hủy mới thêm vào */}
//                                 <button 
//                                     type="button" 
//                                     className="acp-cancel-btn" // Bạn cần style thêm class này trong CSS nếu chưa có (ví dụ: background xám)
//                                     onClick={handleCancel}
//                                     disabled={isUpdating}
//                                     style={{ marginRight: '10px' }} // Tạm thời style cứng để tách 2 nút
//                                 >
//                                     Hủy
//                                 </button>

//                                 <button 
//                                     type="button" 
//                                     className="acp-submit-btn" 
//                                     onClick={handleUpdateProfile}
//                                     disabled={isUpdating}
//                                 >
//                                     {isUpdating ? 'Đang cập nhật...' : 'Cập nhật hồ sơ'}
//                                 </button>
//                             </div>
//                             </form>
//                         )}
//                     </div>
//                 </div>
//             </div>
//             <Footer />
//         </div>
//     );
// }

// export default AccountPage;

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/useAuth';
// Đảm bảo đường dẫn import đúng tới file api.js của bạn
import { updateProfile, uploadAvatar, getMyOrders, getUserProfile } from '../../api'; 

import Footer from "../Layout/Footer";
import './AccountPage.css';
import Bg_account from '../../assets/flowers/orchid.jpg'; 
import User_img from '../../assets/User.png';

// Import Icons
import { VscAccount, VscSignOut } from "react-icons/vsc";
import { FaClipboardList, FaBoxOpen, FaShippingFast, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
const BE_URL = 'http://localhost:5000';
// --- CÁC HÀM HELPER XỬ LÝ NGÀY THÁNG ---

// 1. Chuyển từ Database (ISO) -> Hiển thị (dd/mm/yyyy)
const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; 

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

// 2. Chuyển từ Input (dd/mm/yyyy) -> Database (ISO)
const parseDate = (dateString) => {
    if (!dateString) return null;
    const parts = dateString.split('/');
    if (parts.length !== 3) return null;

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; 
    const year = parseInt(parts[2], 10);

    const date = new Date(year, month, day);
    if (isNaN(date.getTime())) return null;
    return date.toISOString(); 
};

// ------------------------------------

function AccountPage() {
    const navigate = useNavigate();
    const { isLoggedIn, logout } = useAuth();
    const fileInputRef = useRef(null);

    // --- STATES ---
    const [activeSection, setActiveSection] = useState('profile'); // profile | orders
    const [activeOrderTab, setActiveOrderTab] = useState('all');
    
    // State đơn hàng
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(false);

    // State thông tin User
    const [userData, setUserData] = useState({
        username: '',
        name: '',
        email: '',
        gender: 'Nam',
        birthday: ''
    });
    const [avatar, setAvatar] = useState(User_img);
    const [isUpdating, setIsUpdating] = useState(false); // Dùng chung cho loading update profile/avatar

    // --- 1. LẤY THÔNG TIN USER ---
    // --- 1. LẤY THÔNG TIN USER (Đã sửa để Debug) ---
    useEffect(() => {
        const fetchUserData = async () => {
            if (!isLoggedIn) {
                navigate('/');
                return;
            }
            try {
                const response = await getUserProfile();
                
                // --- BƯỚC 1: LOG KIỂM TRA DỮ LIỆU GỐC ---
                console.log("🔥 API Response User:", response);

                // Xử lý linh hoạt: Lấy data từ axios response hoặc lấy trực tiếp
                const resData = response.data || response; 
                
                // --- BƯỚC 2: TÌM OBJECT CHỨA INFO USER ---
                // Ưu tiên lấy trong .data, nếu không có thì lấy chính resData
                const u = resData.data || resData;
                
                console.log("👤 User Object sau khi bóc tách:", u);

                if (u) {
                    // Chuẩn hóa giới tính
                    let genderValue = 'Nam';
                    const rawGender = u.gender || u.sex; // Phòng hờ BE đặt tên là sex
                    if (rawGender && (rawGender.toLowerCase() === 'nữ' || rawGender.toLowerCase() === 'female')) {
                        genderValue = 'Nữ';
                    }

                    // --- BƯỚC 3: MAPPING DỮ LIỆU (Phòng hờ lệch tên) ---
                    setUserData({
                        // Thử nhiều tên biến phổ biến mà BE hay đặt
                        username: u.username || u.name || u.fullName || 'User',
                        name: u.name || u.fullName || u.fullname || '', 
                        email: u.email || u.user_email || '',
                        gender: genderValue,
                        birthday: u.birthday || u.dob || u.dateOfBirth ? formatDate(u.birthday || u.dob || u.dateOfBirth) : ''
                    });

                    // Xử lý Avatar
                    if (u.avatar) {
                        const avatarUrl = u.avatar.startsWith('http') ? u.avatar : `${BE_URL}${u.avatar}`;
                        setAvatar(`${avatarUrl}?t=${new Date().getTime()}`);
                    }
                }
            } catch (error) {
                console.error("Lỗi tải thông tin user:", error);
            }
        };
        fetchUserData();
    }, [isLoggedIn, navigate]);

    // --- 2. LẤY DANH SÁCH ĐƠN HÀNG (QUAN TRỌNG) ---
    const fetchOrdersData = useCallback(async () => {
        if (!isLoggedIn) return;
        setLoadingOrders(true);
        try {
            // Gọi API
            const response = await getMyOrders();
            
            // LOG DEBUG: Kiểm tra dữ liệu thực tế
            console.log("Full Axios Response:", response);
            
            // Xử lý cấu trúc lồng nhau: Axios Wrap -> Backend Object -> Data Array
            const backendResponse = response.data; // { success: true, data: [...] }

            if (backendResponse && backendResponse.success) {
                // Đảm bảo luôn set là mảng
                setOrders(Array.isArray(backendResponse.data) ? backendResponse.data : []);
            } else {
                setOrders([]);
            }
        } catch (error) {
            console.error("Lỗi tải đơn hàng:", error);
            setOrders([]);
        } finally {
            setLoadingOrders(false);
        }
    }, [isLoggedIn]);

    // Gọi API đơn hàng khi chuyển sang tab 'orders'
    useEffect(() => {
        if (activeSection === 'orders') {
            fetchOrdersData();
        }
    }, [activeSection, fetchOrdersData]);

    // --- HANDLERS ---

    const handleMenuClick = (menuItem) => {
        if (menuItem === 'logout') {
            logout();
            navigate('/');
        } else {
            setActiveSection(menuItem);
        }
    };

    const handleInputChange = (field, value) => {
        setUserData(prev => ({ ...prev, [field]: value }));
    };

    // Lọc đơn hàng theo Tab
    const getFilteredOrders = () => {
        if (!orders || orders.length === 0) return [];
        if (activeOrderTab === 'all') return orders;
        
        return orders.filter(order => {
            const status = order.status ? order.status.toLowerCase() : '';
            switch (activeOrderTab) {
                case 'pending': 
                    return status.includes('awaiting') || status.includes('processing') || status.includes('pending');
                case 'shipping': 
                    return status.includes('shipped') || status.includes('shipping');
                case 'completed': 
                    return status.includes('delivered') || status.includes('completed');
                case 'cancelled': 
                    return status.includes('cancelled');
                default: 
                    return false;
            }
        });
    };

    const handleAvatarChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            setIsUpdating(true);
            try {
                const response = await uploadAvatar(file);
                // Lưu ý: api upload có thể trả về cấu trúc khác, cần check kỹ api.js
                // Giả sử response trả về { success: true, avatar: "url..." }
                // Hoặc nếu dùng axios thì check response.data
                const resData = response.data || response; 

                if (resData.success) {
                    setAvatar(`${resData.avatar}?t=${new Date().getTime()}`);
                    alert('Cập nhật ảnh đại diện thành công!');
                } else {
                    alert('Lỗi upload ảnh!');
                }
            } catch (error) {
                console.error(error);
                alert('Có lỗi xảy ra khi upload ảnh.');
            } finally {
                setIsUpdating(false);
            }
        }
    };

    const handleUpdateProfile = async () => {
        setIsUpdating(true);
        try {
            const standardBirthday = parseDate(userData.birthday);
            const payload = {
                name: userData.name,
                gender: userData.gender,
                birthday: standardBirthday
            };

            const response = await updateProfile(payload);
            const resData = response.data || response;

            if (resData.success) {
                alert('Cập nhật hồ sơ thành công!');
            } else {
                alert(`Lỗi: ${resData.error || 'Không thể cập nhật'}`);
            }
        } catch (error) {
            alert('Lỗi kết nối server.');
        } finally {
            setIsUpdating(false);
        }
    };
    // Hàm reset form về dữ liệu gốc từ Server
        const handleCancel = async () => {
            // Gọi lại logic lấy thông tin như lúc mới vào trang
            const fetchUserData = async () => {
                try {
                    setIsUpdating(true); // Hiện loading
                    const response = await getUserProfile();
                    const resData = response.data;

                    if (resData && resData.success && resData.data) {
                        const u = resData.data;
                        // Chuẩn hóa giới tính
                        let genderValue = 'Nam';
                        if (u.gender && (u.gender.toLowerCase() === 'nữ' || u.gender.toLowerCase() === 'female')) {
                            genderValue = 'Nữ';
                        }

                        setUserData({
                            username: u.username || u.name,
                            name: u.name || '',
                            email: u.email || '',
                            gender: genderValue,
                            birthday: u.birthday ? formatDate(u.birthday) : ''
                        });

                        // Xử lý Avatar (có thêm BE_URL)
                        if (u.avatar) {
                            const avatarUrl = u.avatar.startsWith('http') ? u.avatar : `${BE_URL}${u.avatar}`;
                            setAvatar(`${avatarUrl}?t=${new Date().getTime()}`);
                        }
                    }
                } catch (error) {
                    console.error("Lỗi tải lại thông tin:", error);
                } finally {
                    setIsUpdating(false);
                }
            };
            fetchUserData();
        };
    // --- RENDER CONTENT ---

    const renderOrderHistory = () => {
        const orderTabs = [
            { key: 'all', label: 'Tất cả', icon: <FaClipboardList /> },
            { key: 'pending', label: 'Chờ xác nhận', icon: <FaBoxOpen /> },
            { key: 'shipping', label: 'Đang giao', icon: <FaShippingFast /> },
            { key: 'completed', label: 'Hoàn thành', icon: <FaCheckCircle /> },
            { key: 'cancelled', label: 'Đã hủy', icon: <FaTimesCircle /> },
        ];

        const filteredList = getFilteredOrders();

        return (
            <div className="acp-library-content"> 
                {/* Tabs */}
                <div className="acp-library-tabs">
                    {orderTabs.map((tab) => (
                        <button
                            key={tab.key}
                            className={`acp-library-tab-btn ${activeOrderTab === tab.key ? 'acp-tab-active' : ''}`}
                            onClick={() => setActiveOrderTab(tab.key)}
                        >
                            <span className="acp-tab-icon">{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>
                
                <div className="acp-content-divider"></div>

                {loadingOrders ? (
                    <div className="acp-loading">Đang tải danh sách đơn hàng...</div>
                ) : (
                    <div className="acp-orders-list">
                        {filteredList.length > 0 ? (
                            filteredList.map((order) => {
                                // Tạo class CSS an toàn cho status (lowercase + replace space)
                                const safeStatus = order.status ? order.status.toLowerCase().replace(/\s+/g, '-') : 'unknown';
                                
                                return (
                                    <div key={order._id} className="acp-order-card">
                                        {/* Header Đơn Hàng */}
                                        <div className="acp-card-header">
                                            <div className="acp-header-left">
                                                <span className="acp-id">#{order._id.slice(-8).toUpperCase()}</span>
                                                <span className="acp-date">
                                                    {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                                </span>
                                            </div>
                                            <div className={`acp-status-badge status-${safeStatus}`}>
                                                {order.status}
                                            </div>
                                        </div>

                                        {/* Body Danh sách sản phẩm */}
                                        <div className="acp-card-body">
                                            {order.orderItems && order.orderItems.map((item, idx) => (
                                                <div key={idx} className="acp-item-row">
                                                    <div className="acp-item-img-wrapper">
                                                        <img 
                                                            // Logic: Nếu ảnh đã là link full (http...) thì giữ nguyên
                                                            // Nếu là đường dẫn tương đối (/images...) thì nối thêm BE_URL vào
                                                            src={
                                                                item.image 
                                                                ? (item.image.startsWith('http') ? item.image : `${BE_URL}${item.image}`)
                                                                : "https://via.placeholder.com/80"
                                                            }
                                                            
                                                            alt={item.name} 
                                                            className="acp-item-img" // Thêm class để dễ style nếu cần
                                                            onError={(e) => {
                                                                e.target.onerror = null; 
                                                                e.target.src = "https://via.placeholder.com/80"
                                                            }}
                                                        />
                                                        <span className="acp-item-qty">x{item.qty}</span>
                                                    </div>
                                                    <div className="acp-item-details">
                                                        <h4 className="acp-item-name">{item.name}</h4>
                                                    </div>
                                                    <div className="acp-item-price">
                                                        {(item.price || 0).toLocaleString()}₫
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Footer Tổng tiền & Button */}
                                        <div className="acp-card-footer">
                                            <div className="acp-total-section">
                                                <span>Thành tiền:</span>
                                                <span className="acp-total-price">
                                                    {(order.totalPrice || 0).toLocaleString()}₫
                                                </span>
                                            </div>
                                            <div className="acp-action-buttons">
                                                 {/* Logic ẩn hiện nút hủy */}
                                                {(safeStatus === 'awaiting-payment' || safeStatus === 'processing') && (
                                                    <button className="btn-outlined-danger">Hủy đơn</button>
                                                )}
                                                <button className="btn-primary-solid">Xem chi tiết</button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="acp-empty-orders">
                                <FaBoxOpen size={50} color="#ccc" />
                                <p>Chưa có đơn hàng nào.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    if (!isLoggedIn) return null;

    return (
        <div className='acp-container'>
            <div className="acp-username-page">
                {/* --- TOP BANNER --- */}
                <div className="acp-nav">
                    <img src={Bg_account} alt="Background" className="acp-nav-background" />
                    <div className="acp-content">
                        <div className="acp-avatar-container">
                            <img 
                                src={avatar} 
                                alt="user" 
                                className="acp-user-avatar" 
                                onError={(e) => e.target.src = User_img}
                            />
                            <h1>{userData.username}</h1>
                            <button 
                                type="button" 
                                className="acp-change-avatar-btn"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUpdating}
                            >
                                {isUpdating ? 'Đang xử lý...' : 'Thay ảnh'}
                            </button>
                            <input 
                                type="file" 
                                ref={fileInputRef}
                                onChange={handleAvatarChange}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                        </div>
                    </div>
                </div>

                {/* --- MAIN LAYOUT --- */}
                <div className="acp-account-container">
                    {/* SIDEBAR */}
                    <div className="acp-sidebar">
                        <h1 className="acp-sidebar-title">TÀI KHOẢN</h1>
                        <ul className="acp-sidebar-menu">
                            <li 
                                className={`acp-menu-item ${activeSection === 'profile' ? 'acp-active' : ''}`}
                                onClick={() => handleMenuClick('profile')}
                            >
                                <span className="acp-menu-icon"><VscAccount /></span> Thông tin tài khoản
                            </li>
                            <li 
                                className={`acp-menu-item ${activeSection === 'orders' ? 'acp-active' : ''}`} 
                                onClick={() => handleMenuClick('orders')}
                            >
                                <span className="acp-menu-icon"><FaClipboardList /></span> Lịch sử đơn hàng
                            </li>
                            <li className="acp-menu-item" onClick={() => handleMenuClick('logout')}>
                                <span className="acp-menu-icon"><VscSignOut /></span> Đăng xuất
                            </li>
                        </ul>
                    </div>

                    <div className="acp-divider"></div>

                    {/* MAIN CONTENT AREA */}
                    <div className="acp-main-content">
                        {activeSection === 'orders' ? (
                            renderOrderHistory()
                        ) : (
                            <form className="acp-profile-form">
                                {/* Form Info */}
                                <div className="acp-form-group">
                                    <label>Tên đăng nhập</label>
                                    <input type="text" className='acp-input' value={userData.username} disabled />
                                </div>

                                <div className="acp-form-group">
                                    <label>Họ và Tên</label>
                                    <input 
                                        type="text" 
                                        className='acp-input' 
                                        value={userData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                    />
                                </div>

                                <div className="acp-form-group">
                                    <label>Email</label>
                                    <input type="email" className='acp-input' value={userData.email} disabled />
                                </div>

                                <div className="acp-form-group acp-gender-group">
                                    <label>Giới tính</label>
                                    <div className="acp-gender-options">
                                        <label className="acp-gender-option">
                                            <input 
                                                type="radio" name="gender" value="Nam"
                                                checked={userData.gender === 'Nam'}
                                                onChange={(e) => handleInputChange('gender', e.target.value)}
                                            /> Nam
                                        </label>
                                        <label className="acp-gender-option">
                                            <input 
                                                type="radio" name="gender" value="Nữ"
                                                checked={userData.gender === 'Nữ'}
                                                onChange={(e) => handleInputChange('gender', e.target.value)}
                                            /> Nữ
                                        </label>
                                    </div>
                                </div>

                                <div className="acp-form-group">
                                    <label>Ngày sinh (dd/mm/yyyy)</label>
                                    <input 
                                        type="text" 
                                        placeholder="Ví dụ: 01/12/2000"
                                        className='acp-input' 
                                        value={userData.birthday}
                                        onChange={(e) => handleInputChange('birthday', e.target.value)}
                                    />
                                </div>

                                <div className="acp-form-group acp-button-group">
                               {/* Nút Hủy mới thêm vào */}
                                <button 
                                    type="button" 
                                    className="acp-cancel-btn" // Bạn cần style thêm class này trong CSS nếu chưa có (ví dụ: background xám)
                                    onClick={handleCancel}
                                    disabled={isUpdating}
                                    style={{ marginRight: '10px' }} // Tạm thời style cứng để tách 2 nút
                                >
                                    Hủy
                                </button>

                                <button 
                                    type="button" 
                                    className="acp-submit-btn" 
                                    onClick={handleUpdateProfile}
                                    disabled={isUpdating}
                                >
                                    {isUpdating ? 'Đang cập nhật...' : 'Cập nhật hồ sơ'}
                                </button>
                            </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default AccountPage;