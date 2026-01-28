// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { FaXmark } from 'react-icons/fa6';
// import './CartPage.css';

// const BACKEND_URL = 'http://localhost:3000';

// const CartPage = ({ isOpen, onClose, setCartCount }) => {
//     const [cartItems, setCartItems] = useState([]);
//     const navigate = useNavigate();
//     const token = localStorage.getItem('token');

//     useEffect(() => {
//         if (isOpen) {
//             fetchCart();
//         }
//     }, [isOpen]);

//     const fetchCart = async () => {
//         try {
//             if (!token) return;
//             const { data } = await axios.get(`${BACKEND_URL}/api/cart`, {
//                 headers: { Authorization: `Bearer ${token}` }
//             });
//             if (data.success) {
//                 // Mặc định ban đầu chưa chọn gì cả
//                 const itemsWithCheckbox = data.data.map(item => ({ ...item, checked: false }));
//                 setCartItems(itemsWithCheckbox);
//                 if (setCartCount) setCartCount(data.data.length);
//             }
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     // --- LOGIC MỚI: XỬ LÝ CHỌN TẤT CẢ ---
    
//     // Kiểm tra xem tất cả có đang được chọn không
//     const isAllSelected = cartItems.length > 0 && cartItems.every(item => item.checked);

//     // Hàm xử lý khi click vào ô "Chọn tất cả"
//     const handleSelectAll = () => {
//         const newStatus = !isAllSelected; // Nếu đang chọn hết thì bỏ chọn, và ngược lại
//         const newItems = cartItems.map(item => ({ ...item, checked: newStatus }));
//         setCartItems(newItems);
//     };
//     // ------------------------------------

//     const handleCheckboxChange = (id) => {
//         const newItems = cartItems.map(item =>
//             item._id === id ? { ...item, checked: !item.checked } : item
//         );
//         setCartItems(newItems);
//     };

//     const updateQuantity = async (id, newQty) => {
//         if (newQty < 1) return; // Không cho giảm dưới 1

//         // 1. Cập nhật giao diện trước (Optimistic UI) để người dùng thấy nhanh, không bị delay
//         const oldItems = [...cartItems]; // Lưu lại phòng khi lỗi thì hoàn tác
//         const newItems = cartItems.map(item =>
//             item._id === id ? { ...item, qty: newQty } : item
//         );
//         setCartItems(newItems);

//         try {
//             // 2. Gọi API bắn lên server
//             // Giả sử API update của bạn là: PUT /api/cart/:id
//             if (token) {
//                 await axios.put(
//                     `${BACKEND_URL}/api/cart/${id}`, 
//                     { qty: newQty }, 
//                     { headers: { Authorization: `Bearer ${token}` } }
//                 );
//             }
//         } catch (error) {
//             console.error("Lỗi update API:", error);
//             alert("Không thể cập nhật số lượng, vui lòng thử lại!");
//             setCartItems(oldItems); // Hoàn tác lại nếu lỗi
//         }
//     };

//     const removeItem = async (id) => {
//         if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;

//         // 1. Cập nhật giao diện trước
//         const oldItems = [...cartItems];
//         const newItems = cartItems.filter(item => item._id !== id);
//         setCartItems(newItems);
        
//         // Cập nhật số lượng trên icon giỏ hàng ngay lập tức
//         if (setCartCount) setCartCount(newItems.length);

//         try {
//             // 2. Gọi API xóa trên server
//             // Giả sử API delete của bạn là: DELETE /api/cart/:id
//             if (token) {
//                 await axios.delete(
//                     `${BACKEND_URL}/api/cart/${id}`,
//                     { headers: { Authorization: `Bearer ${token}` } }
//                 );
//             }
//         } catch (error) {
//             console.error("Lỗi xóa API:", error);
//             alert("Không thể xóa sản phẩm!");
//             setCartItems(oldItems); // Hoàn tác lại nếu lỗi
//             if (setCartCount) setCartCount(oldItems.length);
//         }
//     };

//     const total = cartItems
//         .filter(item => item.checked)
//         .reduce((acc, item) => acc + (item.price * item.qty), 0);
    
//     const selectedItemsCount = cartItems.filter(item => item.checked).length;

//     const handleCheckout = () => {
//         if (selectedItemsCount === 0) return;
//         onClose();
//         const itemsToCheckout = cartItems.filter(item => item.checked);
//         navigate('/checkout', { state: { items: itemsToCheckout } });
//     };

//     return (
//         <>
//             <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
//             <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
//                 <div className="cart-header">
//                     <h3 className="cart-title">Giỏ hàng</h3>
//                     <button className="close-btn" onClick={onClose}><FaXmark /></button>
//                 </div>

//                 <div className="cart-body">
//                     {cartItems.length === 0 ? (
//                         <p className="cart-empty-text">Giỏ hàng trống</p>
//                     ) : (
//                         <>
//                             {/* --- Ô CHỌN TẤT CẢ --- */}
//                             <div className="cart-select-all-row">
//                                 <input 
//                                     type="checkbox" 
//                                     className="cart-item-checkbox"
//                                     checked={isAllSelected}
//                                     onChange={handleSelectAll}
//                                     id="select-all-checkbox"
//                                 />
//                                 <label htmlFor="select-all-checkbox" style={{cursor: 'pointer', fontWeight: '600'}}>
//                                     Chọn tất cả ({cartItems.length} sản phẩm)
//                                 </label>
//                             </div>

//                             {/* --- DANH SÁCH SẢN PHẨM --- */}
//                             {cartItems.map((item,index) => (
//                                 <div key={index} className="drawer-item">
//                                     <input 
//                                         type="checkbox" 
//                                         className="cart-item-checkbox"
//                                         checked={item.checked} 
//                                         onChange={() => handleCheckboxChange(item._id)}
//                                     />
                                    
//                                     <div className="cart-item-remove" onClick={() => removeItem(item._id)}>
//                                         <FaXmark size={14} />
//                                     </div>

//                                     <img src={`${BACKEND_URL}${item.image}`} alt={item.name} />

//                                     <div className="item-details">
//                                         <h4>{item.name}</h4>
//                                         <div className="item-price">{item.price.toLocaleString()}đ</div>

//                                         <div className="qty-control">
//                                             <button className="qty-btn" onClick={() => updateQuantity(item._id, item.qty - 1)} disabled={item.qty <= 1}>-</button>
//                                             <span className="qty-number">{item.qty}</span>
//                                             <button className="qty-btn" onClick={() => updateQuantity(item._id, item.qty + 1)}>+</button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ))}
//                         </>
//                     )}
//                 </div>

//                 {cartItems.length > 0 && (
//                     <div className="cart-footer">
//                         <div className="cart-total-row">
//                             <span className="total-label">Tổng tiền ({selectedItemsCount} sp):</span>
//                             <strong className="total-amount">{total.toLocaleString()}đ</strong>
//                         </div>
//                         <button 
//                             className={`checkout-btn ${selectedItemsCount === 0 ? 'disabled' : ''}`}
//                             onClick={handleCheckout} 
//                             disabled={selectedItemsCount === 0}
//                         >
//                             Thanh toán
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </>
//     );
// };

// export default CartPage;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, updateCartItem, removeFromCart } from '../../api';
import { FaXmark } from 'react-icons/fa6';
import './CartPage.css';

import flo1 from '../../assets/flowers/Pelargonium.png';
import flo2 from '../../assets/flowers/hoa_dong_tien.png';
import flo3 from '../../assets/flowers/lan_ho_diep.png';

const BACKEND_URL = 'http://localhost:5000';

const CartPage = ({ isOpen, onClose, setCartCount }) => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // LẤY DỮ LIỆU TỪ SERVER
    const fetchCartItems = async () => {
        try {
            setLoading(true);
            const response = await getCart();
            if (response.data.success) {
                // Backend trả về mảng items. 
                // Ta cần map thêm thuộc tính 'checked: true' để phục vụ việc chọn mua ở frontend
                const itemsWithCheck = response.data.data.map(item => ({
                    ...item,
                    checked: true 
                }));
                setCartItems(itemsWithCheck);
                
                // Cập nhật số lượng hiển thị trên icon giỏ hàng (nếu có prop này)
                if (setCartCount) setCartCount(itemsWithCheck.length);
            }
        } catch (error) {
            console.error("Lỗi tải giỏ hàng:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchCartItems();
        }
    }, [isOpen]);

    // --- CÁC HÀM LOGIC  ---
    const isAllSelected = cartItems.length > 0 && cartItems.every(item => item.checked);

    const handleSelectAll = () => {
        const newStatus = !isAllSelected;
        const newItems = cartItems.map(item => ({ ...item, checked: newStatus }));
        setCartItems(newItems);
    };

    const handleCheckboxChange = (id) => {
        const newItems = cartItems.map(item =>
            item._id === id ? { ...item, checked: !item.checked } : item
        );
        setCartItems(newItems);
    };

    const updateQuantity = async (id, newQty) => {
        if (newQty < 1) return;
        
        // Optimistic UI: Cập nhật giao diện trước cho mượt
        const oldItems = [...cartItems];
        const newItems = cartItems.map(item =>
            item._id === id ? { ...item, qty: newQty } : item
        );
        setCartItems(newItems);

        try {
            // Gọi API cập nhật
            await updateCartItem(id, { qty: newQty });
        } catch (error) {
            console.error("Lỗi cập nhật số lượng:", error);
            // Nếu lỗi thì revert về cũ
            setCartItems(oldItems);
            alert("Không thể cập nhật số lượng!");
        }
    };

    const removeItem = async (id) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;

        try {
            await removeFromCart(id);
            
            // Xóa thành công thì cập nhật state
            const newItems = cartItems.filter(item => item._id !== id);
            setCartItems(newItems);
            if (setCartCount) setCartCount(newItems.length);
        } catch (error) {
            console.error("Lỗi xóa sản phẩm:", error);
            alert("Xóa thất bại!");
        }
    };

    const getImageUrl = (img) => {
        if (!img) return ''; 
        // Nếu ảnh là link online (http...) thì giữ nguyên, nếu là path local thì thêm localhost
        return img.startsWith('http') ? img : `${BACKEND_URL}${img}`;
    };

    const total = cartItems
        .filter(item => item.checked)
        .reduce((acc, item) => acc + (item.price * item.qty), 0);
    
    const selectedItemsCount = cartItems.filter(item => item.checked).length;

    const handleCheckout = () => {
        if (selectedItemsCount === 0) return;
        onClose();
        navigate('/checkout', { state: { items: cartItems.filter(item => item.checked) } });
    };

    return (
        <>
            <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
            
            <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
                <div className="cart-header">
                    <h3 className="cart-title">Giỏ hàng ({cartItems.length})</h3>
                    <button className="close-btn" onClick={onClose}><FaXmark /></button>
                </div>

                <div className="cart-body">
                    {loading ? (
                        <p style={{textAlign: 'center', marginTop: '20px'}}>Đang tải...</p>
                    ) : cartItems.length === 0 ? (
                        <div className="cart-empty-state">
                            <p className="cart-empty-text">Giỏ hàng của bạn đang trống</p>
                        </div>
                    ) : (
                        <>
                            <div className="cart-select-all-row">
                                <input 
                                    type="checkbox" 
                                    className="cart-item-checkbox"
                                    checked={isAllSelected}
                                    onChange={handleSelectAll}
                                    id="select-all-checkbox"
                                />
                                <label htmlFor="select-all-checkbox" style={{cursor: 'pointer', fontWeight: '600', marginLeft: '8px'}}>
                                    <span className='cart-item-checkbox-text'>Chọn tất cả</span>
                                </label>
                            </div>

                            {cartItems.map((item) => (
                                <div key={item._id} className="drawer-item">
                                    <input 
                                        type="checkbox" 
                                        className="cart-item-checkbox"
                                        checked={item.checked} 
                                        onChange={() => handleCheckboxChange(item._id)}
                                    />
                                    
                                    <div className="cart-item-remove" onClick={() => removeItem(item._id)}>
                                        <FaXmark size={14} />
                                    </div>

                                    {/* Sử dụng hàm getImageUrl để xử lý ảnh */}
                                    <img 
                                        src={getImageUrl(item.imageUrl || item.image)} 
                                        alt={item.name} 
                                        className="cart-item-img"
                                        onError={(e) => {e.target.src = 'https://via.placeholder.com/80'}} // Fallback nếu lỗi ảnh
                                    />

                                    <div className="item-details">
                                        <h4>{item.name}</h4>
                                        <div className="item-price">
                                            {item.price ? item.price.toLocaleString() : 0}đ
                                        </div>

                                        <div className="qty-control">
                                            <button 
                                                className="qty-btn" 
                                                onClick={() => updateQuantity(item._id, item.qty - 1)} 
                                                disabled={item.qty <= 1}
                                            >-</button>
                                            <span className="qty-number">{item.qty}</span>
                                            <button 
                                                className="qty-btn" 
                                                onClick={() => updateQuantity(item._id, item.qty + 1)}
                                            >+</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total-row">
                            <span className="total-label">Tạm tính:</span>
                            <strong className="total-amount">{total.toLocaleString()}đ</strong>
                        </div>
                        <button 
                            className={`checkout-btn ${selectedItemsCount === 0 ? 'disabled' : ''}`}
                            onClick={handleCheckout} 
                            disabled={selectedItemsCount === 0}
                        >
                            Thanh toán ({selectedItemsCount})
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartPage;