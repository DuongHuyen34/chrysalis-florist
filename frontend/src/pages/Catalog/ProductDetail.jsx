import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductById, addToCart, getRelatedProducts, logUserActivity, createProductReview } from '../../api';
import { useAuth } from '../../contexts/useAuth';
import Footer from "../Layout/Footer";
import './ProductDetail.css';
import { FaStar, FaMinus, FaPlus, FaCartPlus, FaCube, FaQrcode, FaTimes, FaCamera } from 'react-icons/fa';
import defaultImg from '../../assets/flowers/flower.png'; 

const BACKEND_URL = 'http://localhost:5000';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const { isLoggedIn } = useAuth();
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submitLoading, setSubmitLoading] = useState(false);

    const [isAdding, setIsAdding] = useState(false);

    const [mainImage, setMainImage] = useState('');
    const [viewMode, setViewMode] = useState('images');

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                setLoading(true);
                setQuantity(1);
                setViewMode('images');

                const { data: productData } = await getProductById(id);
                const product = productData.data;
                setProduct(product);
                
                if (product) {
                    logUserActivity('VIEW_PRODUCT', `Xem sản phẩm: ${product.name}`);
                }

                if (product.images && product.images.length > 0) {
                    setMainImage(product.images[0]);
                } else {
                    setMainImage(product.imageUrl);
                }

                try {
                    
                    if (product.relatedProducts && product.relatedProducts.length > 0) {
                        
                        setRelatedProducts(product.relatedProducts);
                    } else {
                        try {
                            const { data: relatedData } = await getRelatedProducts(id);
                            setRelatedProducts(relatedData.data || []);
                        } catch (err) {
                            console.log("Lỗi lấy sản phẩm liên quan:", err);
                        }
                    }
                } catch (error) {
                    console.log("Không thể lấy sản phẩm liên quan:", error);
                    setRelatedProducts([]);
                }
                
            } catch (error) {
                console.error("Lỗi tải sản phẩm:", error);
            } finally {
                setLoading(false);
            }
        };

        

        fetchProductData();
    }, [id]);

    const handleQuantityChange = (type) => {
        if (type === 'decrease' && quantity > 1) setQuantity(quantity - 1);
        if (type === 'increase' && (!product.stock || quantity < product.stock)) setQuantity(quantity + 1);
    };

    const handleAddToCart = async () => {
        if (!product) return;
        setIsAdding(true);
        try {
            await addToCart({ 
                productId: product._id, 
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl || (product.images && product.images[0]), 
                qty: quantity
            });

            logUserActivity('ADD_TO_CART', `Thêm ${quantity} x ${product.name} vào giỏ`);

            alert(`Đã thêm ${quantity} ${product.name} vào giỏ!`);
        } catch (error) {
            console.error("Lỗi thêm giỏ hàng:", error);
            alert("Lỗi thêm vào giỏ hàng");
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            alert("Vui lòng chọn số sao đánh giá");
            return;
        }
        setSubmitLoading(true);
        try {
            await createProductReview(id, { rating, comment });
            alert("Đánh giá thành công!");
            setRating(0);
            setComment('');
            window.location.reload(); 
        } catch (error) {
            const msg = error.response?.data?.message || error.message;
            alert(msg);
        } finally {
            setSubmitLoading(false);
        }
    };

    const getImageUrl = (path) => {
        if (!path) return defaultImg;
        if (path.startsWith('http')) return path;
        return `${BACKEND_URL}${path}`;
    };

    if (loading) return <div style={{textAlign: 'center', padding: '50px'}}>Đang tải dữ liệu...</div>;
    if (!product) return <div style={{textAlign: 'center', padding: '50px'}}>Không tìm thấy sản phẩm</div>;

    return (
        <div className="product-detail-page">
            <main className="pd-container">
                <div className="pd-top-section">
                    {/* PHẦN ẢNH */}
                    <div className="pd-image-gallery">
                        {viewMode === 'images' && (
                            <>
                                <div className="pd-image-actions">
                                    {product.model3dUrl && (
                                        <button className="pd-action-btn" onClick={() => setViewMode('3d')} title="Xem 3D">
                                            <FaCube /> 3D View
                                        </button>
                                    )}
                                    {product.qrCodeUrl && (
                                        <button className="pd-action-btn" onClick={() => setViewMode('qr')} title="QR Code">
                                            <FaQrcode /> Scan QR
                                        </button>
                                    )}
                                </div>
                                <div className="pd-image-scrollable">
                                    {product.images && product.images.length > 0 ? (
                                        product.images.map((imgSrc, index) => (
                                            <img 
                                                key={index}
                                                src={getImageUrl(imgSrc)}
                                                alt={`thumb-${index}`} 
                                                className={`pd-scroll-image ${mainImage === imgSrc ? 'active' : ''}`}
                                                onClick={() => setMainImage(imgSrc)}
                                                onError={(e) => { e.target.src = defaultImg }} 
                                            />
                                        ))
                                    ) : (
                                        <img src={getImageUrl(product.imageUrl)} className="pd-scroll-image active" alt="thumb" />
                                    )}
                                </div>
                            </>
                        )}
                        {viewMode === '3d' && (
                            <div className="pd-view-container">
                                <button className="pd-close-view-btn" onClick={() => setViewMode('images')}>
                                    Đóng 3D <FaTimes />
                                </button>
                                <model-viewer
                                    src={getImageUrl(product.model3dUrl)}
                                    poster={getImageUrl(product.images?.[0] || product.imageUrl)}
                                    alt={product.name}
                                    auto-rotate
                                    camera-controls
                                    ar
                                    shadow-intensity="1"
                                    style={{width: '100%', height: '100%', minHeight: '500px'}}
                                ></model-viewer>
                                <p className="pd-view-note">Dùng chuột hoặc ngón tay để xoay mô hình</p>
                            </div>
                        )}

                        {viewMode === 'qr' && (
                            <div className="pd-view-container pd-qr-container">
                                <button className="pd-close-view-btn" onClick={() => setViewMode('images')}>
                                    Đóng <FaTimes />
                                </button>
                                
                                <div className="pd-qr-box">
                                    <h3>Thử hoa trong không gian của bạn</h3>
                                    <div className="pd-qr-image-wrapper">
                                        <img src={getImageUrl(product.qrCodeUrl)} alt="QR Code" />
                                        <div className="pd-scan-line"></div>
                                    </div>
                                    <div className="pd-qr-instructions">
                                        <p><FaCamera /> 1. Mở camera trên điện thoại</p>
                                        <p><FaQrcode /> 2. Hướng camera vào mã QR ở trên</p>
                                        <p><FaCube /> 3. Nhấp vào liên kết để xem AR</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pd-info-section">
                        <h1 className="pd-title">{product.name}</h1>
                        
                        <div className="pd-rating">
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} color={i < Math.floor(product.averageRating) ? "#FFD700" : "#ddd"} />
                            ))}
                            <span>({product.numOfReviews || 0} đánh giá)</span>
                        </div>

                        <div className='pd-price'>
                            {product.price.toLocaleString()}đ
                        </div>

                        <div className="pd-price-row">
                            <div className="pd-quantity-selector">
                                <button onClick={() => handleQuantityChange('decrease')}><FaMinus /></button>
                                <span>{quantity}</span>
                                <button onClick={() => handleQuantityChange('increase')}><FaPlus /></button>
                            </div>
                            <button className="pd-add-btn" onClick={handleAddToCart}>
                                Thêm vào giỏ hàng
                            </button>
                        </div>

                        <div className="pd-description">
                            <h3>Mô tả ngắn</h3>
                            <p className="pd-full-desc">{product.description}</p>
                        </div>

                        <div className="pd-specifications">
                            <h3>Thông số cây trồng</h3>
                            <div className="pd-spec-grid">
                                <div className="pd-spec-item">
                                    <span>Chiều cao:</span> <strong>{product.specifications?.plantHeight || 'N/A'}</strong>
                                </div>
                                <div className="pd-spec-item">
                                    <span>Kích thước bầu:</span> <strong>{product.specifications?.potSize || 'N/A'}</strong>
                                </div>
                                <div className="pd-spec-item">
                                    <span>Tuổi cây:</span> <strong>{product.specifications?.plantAge || 'N/A'}</strong>
                                </div>
                                <div className="pd-spec-item">
                                    <span>Tình trạng:</span> <strong>{product.specifications?.condition || 'N/A'}</strong>
                                </div>
                                <div className="pd-spec-item">
                                    <span>Môi trường:</span> <strong>{product.specifications?.environment || 'N/A'}</strong>
                                </div>
                            </div>
                        </div>
                        <div className="pd-reviews-section" style={{ marginTop: '40px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
                            <h3>ĐÁNH GIÁ SẢN PHẨM ({product.numOfReviews || 0})</h3>
                            
                            <div className="pd-reviews-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                                {/* Cột 1: Danh sách đánh giá */}
                                <div className="pd-reviews-list">
                                    {product.reviews && product.reviews.length === 0 && <p>Chưa có đánh giá nào.</p>}
                                    {product.reviews && product.reviews.map((review) => (
                                        <div key={review._id} className="review-item" style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                                            <strong>{review.name}</strong>
                                            <div className="review-rating" style={{ color: '#FFD700' }}>
                                                {[...Array(5)].map((_, i) => (
                                                    <FaStar key={i} color={i < review.rating ? "#FFD700" : "#ddd"} size={14} />
                                                ))}
                                            </div>
                                            <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>{new Date(review.createdAt).toLocaleDateString('vi-VN')}</p>
                                            <p>{review.comment}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="pd-review-form">
                                    <h4>Viết đánh giá của bạn</h4>
                                    {isLoggedIn ? (
                                        <form onSubmit={submitHandler}>
                                            <div className="form-group" style={{ marginBottom: '15px' }}>
                                                <label>Đánh giá:</label>
                                                <div style={{ marginTop: '5px' }}>
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <FaStar 
                                                            key={star} 
                                                            size={24}
                                                            style={{ cursor: 'pointer', marginRight: '5px' }}
                                                            color={star <= rating ? "#FFD700" : "#ddd"}
                                                            onClick={() => setRating(star)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="form-group" style={{ marginBottom: '15px' }}>
                                                <label>Nhận xét:</label>
                                                <textarea
                                                    style={{ width: '100%', padding: '10px', marginTop: '5px', minHeight: '80px' }}
                                                    value={comment}
                                                    onChange={(e) => setComment(e.target.value)}
                                                    placeholder="Chia sẻ cảm nhận của bạn về sản phẩm..."
                                                    required
                                                ></textarea>
                                            </div>
                                            <button 
                                                type="submit" 
                                                disabled={submitLoading}
                                                style={{ padding: '10px 20px', background: '#2e5a38', color: '#fff', border: 'none', cursor: 'pointer' }}
                                            >
                                                {submitLoading ? 'Đang gửi...' : 'Gửi đánh giá'}
                                            </button>
                                        </form>
                                    ) : (
                                        <div className="alert-login">
                                            Vui lòng <a href="/login" style={{color: 'blue'}}>đăng nhập</a> để viết đánh giá.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pd-instructions-section">
                    <div className="pd-instr-col">
                        <h3>HƯỚNG DẪN TRỒNG</h3>
                        <div className="pd-instr-content">
                            {product.plantingInstructions ? (
                                product.plantingInstructions.split('\n').map((line, idx) => (
                                    <p key={idx}>{line}</p>
                                ))
                            ) : (
                                <p>Chưa có hướng dẫn trồng</p>
                            )}
                        </div>
                    </div>
                    <div className="pd-instr-divider"></div>
                    <div className="pd-instr-col">
                        <h3>CHĂM SÓC & LƯU Ý</h3>
                        <div className="pd-instr-content">
                            {product.careInstructions ? (
                                product.careInstructions.split('\n').map((line, idx) => (
                                    <p key={idx}>{line}</p>
                                ))
                            ) : (
                                <p>Chưa có hướng dẫn chăm sóc</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="pd-related-section">
                    <h3 className="pd-related-title">SẢN PHẨM LIÊN QUAN</h3>
                    <div className="pd-related-grid">
                        {relatedProducts.length > 0 ? (
                            relatedProducts.map((item) => (
                                <div key={item._id} className="pd-related-card" onClick={() => {
                                    navigate(`/product/${item._id}`);
                                    window.scrollTo(0,0);
                                }}>
                                    <div className="pd-rel-img-wrap">
                                        <img 
                                            src={getImageUrl(item.imageUrl)} 
                                            alt={item.name} 
                                            onError={(e) => {e.target.src = defaultImg}} 
                                        />
                                        <button className="pd-rel-view-btn">Xem chi tiết</button>
                                    </div>
                                    <div className="pd-rel-info">
                                        <h4>{item.name}</h4>
                                        <p>{item.price?.toLocaleString()}đ</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="pd-no-related">Không có sản phẩm liên quan</p>
                        )}
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default ProductDetail;