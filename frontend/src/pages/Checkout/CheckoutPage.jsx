// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import './Checkout.css';
// import Header from "../Layout/Header";
// import Footer from "../Layout/Footer";
// import productImg from '../../assets/logoCF.png';
// import momoIcon from '../../assets/momo.png';
// import { FaMoneyBillWave, FaBuildingColumns } from "react-icons/fa6";

// const CheckoutPage = () => {
//     const navigate = useNavigate();

//     const [formData, setFormData] = useState({
//         fullName: '',
//         email: '',
//         phone: '',
//         note: '',
//         address: '',
//         province: '',
//         district: '',
//         ward: '',
//         deliveryMethod: 'delivery',
//         paymentMethod: 'cash',
//         isGift: false,
//         giftReceiver: '',
//         giftPhone: ''
//     });

//     const handleChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: type === 'checkbox' ? checked : value
//         }));
//     };

//     const handleDeliveryChange = (e) => {
//         setFormData(prev => ({ ...prev, deliveryMethod: e.target.value }));
//     };

//     const handleCompleteOrder = (e) => {
//         e.preventDefault();
//         console.log("Order Data:", formData);
//         navigate('/ok');
//     };

//     return (
//         <div className="checkout-wrapper">
//             <Header />

//             <div className="checkout-container">

//                 <div className="chk-left">
//                     <h1 className="chk-brand">Chrysalis florist</h1>
                    
//                     <div className="chk-section-title">
//                         Thông tin giao hàng
//                         <span className="chk-login-text">
//                             Bạn đã có tài khoản? <Link to="/login" className="chk-login-link">Đăng nhập</Link>
//                         </span>
//                     </div>

//                     <form onSubmit={handleCompleteOrder}>

//                         <div className="chk-form-group">
//                             <input 
//                                 type="text" name="fullName" placeholder="Họ và tên" 
//                                 className="chk-input" onChange={handleChange} 
//                             />
//                         </div>

//                         <div className="chk-form-group chk-row">
//                             <input 
//                                 type="email" name="email" placeholder="Email" 
//                                 className="chk-input" style={{flex: 1.5}} onChange={handleChange} 
//                             />
//                             <input 
//                                 type="tel" name="phone" placeholder="Số điện thoại" 
//                                 className="chk-input" style={{flex: 1}} onChange={handleChange} 
//                             />
//                         </div>

//                         <div className="chk-form-group">
//                             <input 
//                                 type="text" name="note" placeholder="Ghi chú" 
//                                 className="chk-input" onChange={handleChange} 
//                             />
//                         </div>

//                         <div className="chk-form-group chk-radio-group">

//                             <label className="chk-radio-option">
//                                 <input 
//                                     type="radio" 
//                                     name="deliveryMethod" 
//                                     value="delivery"
//                                     checked={formData.deliveryMethod === 'delivery'}
//                                     onChange={handleDeliveryChange}
//                                 />
//                                 <span className="chk-radio-label">Giao tận nơi</span>
//                             </label>

//                             {formData.deliveryMethod === 'delivery' && (
//                                 <div className="chk-expand-content">
//                                     <div className="chk-form-group">
//                                         <input 
//                                             type="text" name="address" placeholder="Địa chỉ chi tiết" 
//                                             className="chk-input" onChange={handleChange} 
//                                         />
//                                     </div>
//                                     <div className="chk-form-group chk-row">
//                                         <select name="province" className="chk-select" onChange={handleChange}>
//                                             <option value="">Chọn tỉnh / thành</option>
//                                             <option value="HN">Hà Nội</option>
//                                             <option value="HCM">TP.HCM</option>
//                                         </select>
//                                         <select name="district" className="chk-select" onChange={handleChange}>
//                                             <option value="">Chọn quận / huyện</option>
//                                             <option value="Q1">Quận 1</option>
//                                             <option value="Q1">Hà Đông</option>
//                                             <option value="Q1">Ba Đình</option>
//                                             <option value="Q1">Quận 12</option>
//                                             <option value="Q1">Quận 7</option>
//                                         </select>
//                                         <select name="ward" className="chk-select" onChange={handleChange}>
//                                             <option value="">Chọn phường / xã</option>
//                                             <option value="P1">Phường 1</option>
//                                         </select>
//                                     </div>
//                                 </div>
//                             )}

//                             <label className="chk-radio-option">
//                                 <input 
//                                     type="radio" 
//                                     name="deliveryMethod" 
//                                     value="pickup"
//                                     checked={formData.deliveryMethod === 'pickup'}
//                                     onChange={handleDeliveryChange}
//                                 />
//                                 <span className="chk-radio-label">Nhận tại cửa hàng</span>
//                             </label>
//                         </div>

//                         <h2 className="chk-section-title">Phương thức vận chuyển</h2>
//                         <div className="chk-shipping-placeholder">
//                             <span style={{'font-size': '50px', 'marginBottom': '10px'}} >&#128203;</span>
//                             {formData.deliveryMethod === 'delivery' 
//                                 ? "Vui lòng nhập địa chỉ để xem phí vận chuyển"
//                                 : "Nhận hàng trực tiếp tại cửa hàng (Miễn phí vận chuyển)"
//                             }
//                         </div>

//                         <h2 className="chk-section-title">Phương thức thanh toán</h2>
//                         <div className="chk-radio-group">

//                             <label className="chk-radio-option">
//                                 <input 
//                                     type="radio" name="paymentMethod" value="cash" 
//                                     defaultChecked onChange={handleChange} 
//                                 />
//                                 <span className="chk-radio-label">
//                                     Thanh toán khi giao hàng
//                                     <FaMoneyBillWave color="#555" size={20}></FaMoneyBillWave>
//                                 </span>
//                             </label>

//                             <label className="chk-radio-option">
//                                 <input 
//                                     type="radio" name="paymentMethod" value="bank" 
//                                     onChange={handleChange} 
//                                 />
//                                 <span className="chk-radio-label">
//                                     Chuyển khoản qua ngân hàng
//                                     <FaBuildingColumns color="#555" size={20}></FaBuildingColumns>
//                                 </span>
//                             </label>
//                             {formData.paymentMethod === 'bank' && (
//                                 <div className="chk-expand-content">
//                                     <p>Quý khách chuyển khoản số tiền cần thanh toán:</p>
//                                     <p><b>Số TK:</b> 0123 456 789 - <b>Chủ TK:</b> DUONG THI HUYEN</p>
//                                     <p><b>Ngân hàng:</b> MB BANK</p>
//                                     <p><b>Nội dung:</b> SĐT DATHANG</p>
//                                 </div>
//                             )}

//                             <label className="chk-radio-option">
//                                 <input 
//                                     type="radio" name="paymentMethod" value="momo" 
//                                     onChange={handleChange} 
//                                 />
//                                 <span className="chk-radio-label">
//                                     Ví MoMo
//                                     <img src={momoIcon} alt="momo" className="chk-icon" />
//                                 </span>
//                             </label>
//                         </div>

//                         <button type="submit" className="chk-submit-btn">Hoàn tất đơn hàng</button>
//                     </form>
//                 </div>

//                 <div className='chk-lr-divider'></div>

//                 <div className="chk-right">
//                     <div className="chk-product-item">
//                         <div className="chk-img-wrapper">
//                             <img src={productImg} alt="Product" />
//                             <span className="chk-qty-badge">1</span>
//                         </div>
//                         <div className="chk-prod-info">
//                             <div className="chk-prod-name">Hoa Hồng mini</div>
//                         </div>
//                         <div className="chk-prod-price">180.000₫</div>
//                     </div>

//                     <div className="chk-divider"></div>

//                     <div className="chk-summary-row">
//                         <span>Tạm tính</span>
//                         <span>180.000₫</span>
//                     </div>
//                     <div className="chk-summary-row">
//                         <span>Phí vận chuyển</span>
//                         <span>-</span>
//                     </div>

//                     <div className="chk-divider"></div>

//                     <div className="chk-total-row">
//                         <span className="chk-total-label">Tổng tiền</span>
//                         <span className="chk-total-price">180.000₫</span>
//                     </div>
//                 </div>

//             </div>

//             <Footer />
//         </div>
//     );
// };

// export default CheckoutPage;

// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { FaMoneyBillWave, FaBuildingColumns, FaXmark } from 'react-icons/fa6';
// import axios from 'axios';
// import './Checkout.css';
// import Footer from "../Layout/Footer";
// import productImg from '../../assets/logoCF.png';
// import momoIcon from '../../assets/momo.png';

// const BACKEND_URL = 'http://localhost:3000'; // Thêm dòng này để nối chuỗi ảnh

// const CheckoutPage = () => {
//     const navigate = useNavigate();
//     const location = useLocation();
    
//     // --- SỬA LỖI TẠI ĐÂY ---
//     // Lúc gửi từ Cart là 'items', nên lúc nhận cũng phải là 'items'
//     const selectedItems = location.state?.items || []; 
    
//     // Tính lại tổng tiền hoặc lấy từ state (nếu bên Cart đã tính rồi)
//     const subtotal = selectedItems.reduce((acc, item) => acc + item.price * item.qty, 0);

//     const [formData, setFormData] = useState({
//         fullName: '', email: '', phone: '', note: '',
//         address: '', province: '', district: '', ward: '',
//         deliveryMethod: 'delivery', paymentMethod: 'cash'
//     });

//     const [paymentInfo, setPaymentInfo] = useState(null);

//     // 1. Lấy thông tin User khi load trang
//     useEffect(() => {
//         const fetchUserData = async () => {
//             try {
//                 const token = localStorage.getItem('token');
//                 if (!token) return; // Nếu không có token thì thôi
                
//                 const { data } = await axios.get('/api/auth/me', {
//                     headers: { Authorization: `Bearer ${token}` }
//                 });
//                 const user = data.data;
//                 setFormData(prev => ({
//                     ...prev,
//                     fullName: user.name || '',
//                     email: user.email || '',
//                     phone: user.address?.phone || '',
//                     address: user.address?.street || '',
//                     province: user.address?.city || ''
//                 }));
//             } catch (err) { console.log("Chưa đăng nhập hoặc token hết hạn"); }
//         };
//         fetchUserData();
//     }, []);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     // 2. Xử lý đặt hàng
//     const handleCompleteOrder = async (e) => {
//         e.preventDefault();
//         try {
//             const token = localStorage.getItem('token');
//             const orderPayload = {
//                 orderItems: selectedItems, // Gửi danh sách item lên Server
//                 shippingAddress: {
//                     street: formData.address,
//                     city: formData.province,
//                     phone: formData.phone
//                 },
//                 paymentMethod: formData.paymentMethod === 'bank' ? 'BankTransfer' : 'COD',
//                 totalPrice: subtotal // (Tuỳ backend có yêu cầu gửi tổng tiền không)
//             };

//             const { data } = await axios.post('/api/orders', orderPayload, {
//                 headers: { Authorization: `Bearer ${token}` }
//             });

//             if (data.paymentInfo) {
//                 setPaymentInfo(data.paymentInfo); 
//             } else {
//                 alert("Đặt hàng thành công!"); // Thông báo nhẹ
//                 navigate('/ok'); 
//             }
//         } catch (err) {
//             console.error(err);
//             alert("Đã có lỗi xảy ra khi đặt hàng: " + (err.response?.data?.message || err.message));
//         }
//     };

//     // Nếu người dùng vào thẳng link /checkout mà không qua giỏ hàng (không có item)
//     if (selectedItems.length === 0) {
//         return (
//             <div style={{ padding: '50px', textAlign: 'center' }}>
//                 <h2>Chưa có sản phẩm nào được chọn!</h2>
//                 <button onClick={() => navigate('/cart')} style={{ padding: '10px 20px', cursor: 'pointer' }}>
//                     Quay lại giỏ hàng
//                 </button>
//             </div>
//         );
//     }

//     return (
//         <div className="checkout-wrapper">

//             <div className="checkout-container">
//                 <div className="chk-left">
//                     <h1 className="chk-brand">Chrysalis florist</h1>
                    
//                     <div className="chk-section-title">
//                         Thông tin giao hàng
//                         <span className="chk-login-text">
//                             Bạn đã có tài khoản? <Link to="/login" className="chk-login-link">Đăng nhập</Link>
//                         </span>
//                     </div>

//                     <form onSubmit={handleCompleteOrder}>
//                         <div className="chk-form-group">
//                             <input 
//                                 type="text" name="fullName" placeholder="Họ và tên" 
//                                 className="chk-input" value={formData.fullName} onChange={handleChange} required 
//                             />
//                         </div>
//                         <div className="chk-form-group">
//                             <input 
//                                 type="email" name="email" placeholder="Email" 
//                                 className="chk-input" value={formData.email} onChange={handleChange} 
//                             />
//                         </div>
//                          <div className="chk-form-group">
//                             <input 
//                                 type="text" name="phone" placeholder="Số điện thoại" 
//                                 className="chk-input" value={formData.phone} onChange={handleChange} required 
//                             />
//                         </div>
//                          <div className="chk-form-group">
//                             <input 
//                                 type="text" name="address" placeholder="Địa chỉ cụ thể" 
//                                 className="chk-input" value={formData.address} onChange={handleChange} required 
//                             />
//                         </div>
//                          <div className="chk-form-group">
//                             <input 
//                                 type="text" name="province" placeholder="Tỉnh / Thành phố" 
//                                 className="chk-input" value={formData.province} onChange={handleChange} required 
//                             />
//                         </div>

//                         <div className='chk-section-title'>Phương thức thanh toán</div>
//                         <div className="chk-payment-options" style={{ marginBottom: '20px' }}>
//                              <label className='chk-radio-label'>
//                                 <input 
//                                     type="radio" name="paymentMethod" value="cash" 
//                                     checked={formData.paymentMethod === 'cash'} 
//                                     onChange={handleChange} 
//                                 />
//                                 <FaMoneyBillWave className='chk-icon' color="green"/> Thanh toán khi nhận hàng (COD)
//                             </label>
//                             <label className='chk-radio-label'>
//                                 <input 
//                                     type="radio" name="paymentMethod" value="bank" 
//                                     checked={formData.paymentMethod === 'bank'} 
//                                     onChange={handleChange} 
//                                 />
//                                 <FaBuildingColumns className='chk-icon' color="#004080"/> Chuyển khoản ngân hàng (QR)
//                             </label>
//                         </div>
                        
//                         <button type="submit" className="chk-submit-btn">Hoàn tất đơn hàng</button>
//                     </form>
//                 </div>

//                 <div className='chk-lr-divider'></div>

//                 <div className="chk-right">
//                     {selectedItems.map((item) => (
//                         <div className="chk-product-item" key={item.product || item._id}>
//                             <div className="chk-img-wrapper">
//                                 {/* SỬA LỖI ẢNH: Thêm BACKEND_URL vào src */}
//                                 <img src={`${BACKEND_URL}${item.image}`} alt={item.name} />
//                                 <span className="chk-qty-badge">{item.qty}</span>
//                             </div>
//                             <div className="chk-prod-info">
//                                 <div className="chk-prod-name">{item.name}</div>
//                             </div>
//                             <div className="chk-prod-price">{(item.price * item.qty).toLocaleString()}₫</div>
//                         </div>
//                     ))}
                    
//                     <div style={{ marginTop: '20px', borderTop: '1px solid #ddd', paddingTop: '20px' }}>
//                         <div className="chk-total-row">
//                             <span className="chk-total-label">Tạm tính</span>
//                             <span className="chk-total-price">{subtotal.toLocaleString()}₫</span>
//                         </div>
//                          <div className="chk-total-row">
//                             <span className="chk-total-label">Phí vận chuyển</span>
//                             <span className="chk-total-price">0₫</span>
//                         </div>
//                         <div className="chk-total-row" style={{ fontSize: '1.5em', marginTop: '10px' }}>
//                             <span className="chk-total-label">Tổng cộng</span>
//                             <span className="chk-total-price" style={{ color: '#B93131' }}>{subtotal.toLocaleString()}₫</span>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* MODAL QR THANH TOÁN */}
//             {paymentInfo && (
//                 <div className="qr-overlay">
//                     <div className="qr-modal">
//                         <button className="qr-close" onClick={() => setPaymentInfo(null)}><FaXmark /></button>
//                         <h2 className="chk-brand" style={{textAlign: 'center'}}>Thanh toán chuyển khoản</h2>
//                         <div className="qr-image-container">
//                             <img src={paymentInfo.qrCodeUrl} alt="QR Code" />
//                         </div>
//                         <div className="qr-details">
//                             <p>Vui lòng quét mã QR hoặc chuyển đúng số tiền:</p>
//                             <div className="qr-info-box">
//                                 <p>Số tiền: <strong>{subtotal.toLocaleString()}₫</strong></p>
//                                 <p>Nội dung: <strong style={{color: '#B93131'}}>{paymentInfo.transferCode}</strong></p>
//                             </div>
//                         </div>
//                         <button className="chk-submit-btn" style={{float: 'none', width: '100%'}} onClick={() => navigate('/ok')}>
//                             Tôi đã chuyển khoản thành công
//                         </button>
//                     </div>
//                 </div>
//             )}

//             <Footer />
//         </div>
//     );
// };

// export default CheckoutPage;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaMoneyBillWave, FaBuildingColumns, FaXmark } from 'react-icons/fa6';
import './Checkout.css';
import Footer from "../Layout/Footer";
import { useCart } from '../../contexts/CartContext';

import { createOrder, getUserProfile, removeCartItems } from '../../api';

const BACKEND_URL = 'http://localhost:5000';

const CheckoutPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { removePurchasedItems, fetchCartItems } = useCart();
    
    // Lấy dữ liệu từ trang Giỏ hàng chuyển sang
    const selectedItems = location.state?.items || []; 
    
    // Tính tổng tiền
    const subtotal = selectedItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingFee = 0;
    const finalTotal = subtotal + shippingFee;

    const [formData, setFormData] = useState({
        fullName: '', email: '', phone: '',
        address: '', province: '', district: '', ward: '',
        deliveryMethod: 'delivery', paymentMethod: 'cash'
    });

    const [paymentInfo, setPaymentInfo] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                // Kiểm tra nếu có token mới gọi API
                const token = localStorage.getItem('token');
                if (!token) return; 

                const response = await getUserProfile();
                if (response.success && response.data) {
                    const user = response.data;
                    setFormData(prev => ({
                        ...prev,
                        fullName: user.name || user.fullName || prev.fullName,
                        email: user.email || prev.email,
                        phone: user.phone || prev.phone, 
                        address: user.address?.street || user.address || prev.address, 
                        // Nếu address trong DB là object {street, city...} thì lấy street, không thì lấy string
                        province: user.address?.city || prev.province
                    }));
                }
            } catch (err) { 
                console.log("Lỗi lấy thông tin user:", err);
            }
        };
        fetchUserData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Hàm xử lý hiển thị ảnh
    const getImageUrl = (img) => {
        if (!img) return '';
        return img.startsWith('http') ? img : `${BACKEND_URL}${img}`;
    };

    // XỬ LÝ ĐẶT HÀNG 
    const handleCompleteOrder = async (e) => {
        e.preventDefault();
        
        if (selectedItems.length === 0) {
            alert("Giỏ hàng đang trống!");
            return;
        }

        setLoading(true);

        try {

            const orderItemsPayload = selectedItems.map(item => ({
                product: item.product?._id || item.product || item.productId, // Ưu tiên lấy ID từ object product đã populate
                name: item.name,
                qty: item.qty,
                image: item.imageUrl || item.image,
                price: item.price
            }));

            const orderPayload = {
                orderItems: orderItemsPayload,
                shippingAddress: {
                    street: formData.address,
                    city: formData.province || 'Việt Nam',
                    phone: formData.phone,
                    fullName: formData.fullName
                },
                paymentMethod: formData.paymentMethod === 'bank' ? 'BankTransfer' : 'COD',
                itemsPrice: subtotal,
                shippingPrice: shippingFee,
                totalPrice: finalTotal,
            };

            console.log("Payload gửi đi:", orderPayload);

            const { data } = await createOrder(orderPayload);

            if (data.success) {
                // === QUAN TRỌNG: XÓA SẢN PHẨM ĐÃ MUA KHỎI DATABASE ===
                const purchasedProductIds = selectedItems.map(item => 
                    typeof item.product === 'object' ? item.product._id : item.product
                );
                
                try {
                    // 1. Gọi API báo Backend xóa các món này khỏi Cart Database
                    console.log("Đang xóa sản phẩm khỏi giỏ:", purchasedProductIds);
                    await removeCartItems(purchasedProductIds);
                    
                    // 2. XÓA TRÊN STATE FE (Để giao diện cập nhật ngay lập tức)
                    if (removePurchasedItems) {
                        removePurchasedItems(purchasedProductIds);
                    }

                    // 3. Đồng bộ lại (Tùy chọn, giờ gọi cái này sẽ an toàn vì DB đã sạch)
                    if (fetchCartItems) {
                        // Giảm thời gian chờ hoặc gọi ngay lập tức
                        fetchCartItems(); 
                    }

                } catch (delErr) {
                    console.error("Lỗi khi xóa sản phẩm khỏi giỏ sau thanh toán:", delErr);
                    // Vẫn cho hoàn tất đơn hàng dù lỗi xóa giỏ (tránh kẹt user)
                }
                
                // Xử lý payment info
                if (formData.paymentMethod === 'bank' && data.paymentInfo) {
                    setPaymentInfo(data.paymentInfo); 
                } else {
                    alert("Đặt hàng thành công!");
                    navigate('/ok');
                }
            }
        } catch (err) {
            console.error(err);
            const errorMsg = err.response?.data?.message || err.message;
            alert("Đã có lỗi xảy ra: " + errorMsg);
        } finally {
            setLoading(false);
        }
    };

    // Nếu người dùng vào thẳng link /checkout mà không có item
    if (selectedItems.length === 0) {
        return (
            <div style={{ padding: '100px 20px', textAlign: 'center' }}>
                <h2>Chưa có sản phẩm nào để thanh toán!</h2>
                <button 
                    onClick={() => navigate('/catalog')} 
                    style={{ 
                        marginTop: '20px', padding: '10px 20px', 
                        cursor: 'pointer', background: '#333', color: '#fff', border: 'none' 
                    }}
                >
                    Tiếp tục mua sắm
                </button>
            </div>
        );
    }

    return (
        <div className="checkout-wrapper">
            <div className="checkout-container">
                <div className="chk-left">
                    <h1 className="chk-brand">Chrysalis florist</h1>
                    
                    <div className="chk-section-title">
                        Thông tin giao hàng
                        {!localStorage.getItem('token') && (
                            <span className="chk-login-text">
                                Bạn đã có tài khoản? <Link to="/login" className="chk-login-link">Đăng nhập</Link>
                            </span>
                        )}
                    </div>

                    <form onSubmit={handleCompleteOrder}>
                        <div className="chk-form-group">
                            <input 
                                type="text" name="fullName" placeholder="Họ và tên" 
                                className="chk-input" value={formData.fullName} onChange={handleChange} required 
                            />
                        </div>
                        <div className="chk-form-group">
                            <input 
                                type="email" name="email" placeholder="Email (để nhận thông báo đơn hàng)" 
                                className="chk-input" value={formData.email} onChange={handleChange} required
                            />
                        </div>
                         <div className="chk-form-group">
                            <input 
                                type="text" name="phone" placeholder="Số điện thoại" 
                                className="chk-input" value={formData.phone} onChange={handleChange} required 
                            />
                        </div>
                         <div className="chk-form-group">
                            <input 
                                type="text" name="address" placeholder="Địa chỉ nhận hàng (Số nhà, đường...)" 
                                className="chk-input" value={formData.address} onChange={handleChange} required 
                            />
                        </div>
                         <div className="chk-form-group">
                            <input 
                                type="text" name="province" placeholder="Tỉnh / Thành phố" 
                                className="chk-input" value={formData.province} onChange={handleChange} required 
                            />
                        </div>

                        <div className='chk-section-title' style={{marginTop: '30px'}}>Phương thức thanh toán</div>
                        <div className="chk-payment-options" style={{ marginBottom: '20px' }}>
                             <label className='chk-radio-label'>
                                <input 
                                    type="radio" name="paymentMethod" value="cash" 
                                    checked={formData.paymentMethod === 'cash'} 
                                    onChange={handleChange} 
                                />
                                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                    <FaMoneyBillWave className='chk-icon' color="green"/> 
                                    <span>Thanh toán khi nhận hàng (COD)</span>
                                </div>
                            </label>
                            <label className='chk-radio-label'>
                                <input 
                                    type="radio" name="paymentMethod" value="bank" 
                                    checked={formData.paymentMethod === 'bank'} 
                                    onChange={handleChange} 
                                />
                                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                    <FaBuildingColumns className='chk-icon' color="#004080"/> 
                                    <span>Chuyển khoản ngân hàng (QR)</span>
                                </div>
                            </label>
                        </div>
                        
                        <button type="submit" className="chk-submit-btn" disabled={loading}>
                            {loading ? "Đang xử lý..." : "Hoàn tất đơn hàng"}
                        </button>
                    </form>
                </div>

                <div className='chk-lr-divider'></div>

                <div className="chk-right">
                    <h3 style={{marginBottom: '20px', color: '#333'}}>Đơn hàng của bạn ({selectedItems.length} sản phẩm)</h3>
                    <div className="chk-items-scroll">
                        {selectedItems.map((item, index) => (
                            <div className="chk-product-item" key={index}>
                                <div className="chk-img-wrapper">
                                    {/* Sử dụng hàm getImageUrl để hiển thị ảnh đúng */}
                                    <img 
                                        src={getImageUrl(item.imageUrl || item.image)} 
                                        alt={item.name} 
                                        onError={(e) => {e.target.src = 'https://via.placeholder.com/80'}}
                                    />
                                    <span className="chk-qty-badge">{item.qty}</span>
                                </div>
                                <div className="chk-prod-info">
                                    <div className="chk-prod-name">{item.name}</div>
                                </div>
                                <div className="chk-prod-price">{(item.price * item.qty).toLocaleString()}₫</div>
                            </div>
                        ))}
                    </div>
                    
                    <div style={{ marginTop: '20px', borderTop: '1px solid #ddd', paddingTop: '20px' }}>
                        <div className="chk-total-row">
                            <span className="chk-total-label">Tạm tính</span>
                            <span className="chk-total-price">{subtotal.toLocaleString()}₫</span>
                        </div>
                         <div className="chk-total-row">
                            <span className="chk-total-label">Phí vận chuyển</span>
                            <span className="chk-total-price">{shippingFee === 0 ? "Miễn phí" : `${shippingFee.toLocaleString()}₫`}</span>
                        </div>
                        <div className="chk-total-row" style={{ fontSize: '1.5em', marginTop: '15px', borderTop: '1px dashed #ddd', paddingTop: '15px' }}>
                            <span className="chk-total-label">Tổng cộng</span>
                            <span className="chk-total-price" style={{ color: '#B93131' }}>{finalTotal.toLocaleString()}₫</span>
                        </div>
                    </div>
                </div>
            </div>

            {paymentInfo && (
                <div className="chk-qr-overlay">
                    <div className="chk-qr-modal">
                        <button className="chk-qr-close" onClick={() => setPaymentInfo(null)}><FaXmark /></button>
                        <h2 className="chk-brand" style={{textAlign: 'center', marginBottom: '15px'}}>Thanh toán chuyển khoản</h2>
                        
                        <div className="chk-qr-image-container" style={{textAlign: 'center'}}>
                            {/* Hiển thị QR Code nếu backend trả về URL hoặc base64 */}
                            <img src={paymentInfo.qrCodeUrl || "https://via.placeholder.com/200?text=QR+Code"} alt="QR Code" style={{maxWidth: '200px'}} />
                        </div>
                        
                        <div className="chk-qr-details" style={{marginTop: '20px'}}>
                            <p style={{textAlign: 'center', marginBottom: '10px'}}>Vui lòng quét mã QR hoặc chuyển đúng số tiền:</p>
                            <div className="chk-qr-info-box" style={{background: '#f5f5f5', padding: '15px', borderRadius: '8px'}}>
                                <p>Ngân hàng: <strong>{paymentInfo.bankName || "MB Bank"}</strong></p>
                                <p>Số tài khoản: <strong>{paymentInfo.accountNumber || "0000000000"}</strong></p>
                                <p>Chủ tài khoản: <strong>{paymentInfo.accountName || "CHRYSALIS SHOP"}</strong></p>
                                <hr style={{margin: '10px 0', border: '0', borderTop: '1px dashed #ccc'}}/>
                                <p>Số tiền: <strong style={{color: '#B93131', fontSize: '1.2em'}}>{finalTotal.toLocaleString()}₫</strong></p>
                                <p>Nội dung CK: <strong style={{color: '#2c3e50', background: '#e0e0e0', padding: '2px 5px'}}>{paymentInfo.transferCode || "DH123456"}</strong></p>
                            </div>
                        </div>
                        
                        <button 
                            className="chk-submit-btn" 
                            style={{float: 'none', width: '100%', marginTop: '20px'}} 
                            onClick={() => navigate('/ok')}
                        >
                            Tôi đã chuyển khoản xong
                        </button>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default CheckoutPage;