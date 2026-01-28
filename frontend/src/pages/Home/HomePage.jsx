import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getFeaturedProducts, getBestSellers } from "../../api";
import "./HomePage.css";
import Footer from "../Layout/Footer";
import Bg1 from '../../assets/flowers/bg.png'; 
import Bg2 from '../../assets/flowers/hp2.png'; 
import Bg3 from '../../assets/flowers/hp1.png'; 
import Bg4 from '../../assets/flowers/gerbera-daisy.png'; 
import defaultImg from '../../assets/flowers/Pelargonium.png';

import flo8 from '../../assets/flowers/flower.png';
import flo9 from '../../assets/flowers/place_one.png';
import flo10 from '../../assets/flowers/place_two.png';
import flo11 from '../../assets/flowers/place_three.png';
import flo12 from '../../assets/flowers/place_four.png';
import flo13 from '../../assets/flowers/place_five.png';
import flo14 from '../../assets/flowers/place_six.png';

import { FaSearch, FaShoppingCart, FaUser, FaChevronLeft, FaChevronRight, 
         FaStar, FaCheckCircle, FaClock, FaMapPin, FaCamera } from "react-icons/fa";

const BACKEND_URL = 'http://localhost:5000';

const Homepage = () => {
  const navigate = useNavigate();

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // State để quản lý vị trí slide hiện tại
  const [currentFeaturedSlide, setCurrentFeaturedSlide] = useState(0);
  const [currentBestSellerSlide, setCurrentBestSellerSlide] = useState(0);

  // --- 1. CALL API LẤY DỮ LIỆU ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [featuredRes, bestSellerRes] = await Promise.all([
          getFeaturedProducts(), // Tự động gọi /products?isFeatured=true
          getBestSellers()       // Tự động gọi /products?isBestSeller=true
      ]);

        if (featuredRes.data && featuredRes.data.success) {
            setFeaturedProducts(featuredRes.data.data);
        }
        if (bestSellerRes.data && bestSellerRes.data.success) {
            setBestSellerProducts(bestSellerRes.data.data);
        }
      } catch (error) {
        console.error("Lỗi tải dữ liệu trang chủ:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- XỬ LÝ SLIDER FEATURED (3 sản phẩm/slide) ---
  const featuredSlides = [];
  for (let i = 0; i < featuredProducts.length; i += 3) {
    featuredSlides.push(featuredProducts.slice(i, i + 3));
  }

  const handleFeaturedPrev = () => {
    setCurrentFeaturedSlide(prev => 
      prev === 0 ? featuredSlides.length - 1 : prev - 1
    );
  };

  const handleFeaturedNext = () => {
    setCurrentFeaturedSlide(prev => 
      prev === featuredSlides.length - 1 ? 0 : prev + 1
    );
  };

  // --- XỬ LÝ SLIDER BEST SELLER (4 sản phẩm/slide) ---
  const bestSellerSlides = [];
  for (let i = 0; i < bestSellerProducts.length; i += 4) {
    bestSellerSlides.push(bestSellerProducts.slice(i, i + 4));
  }

  const handleBestSellerPrev = () => {
    setCurrentBestSellerSlide(prev => 
      prev === 0 ? bestSellerSlides.length - 1 : prev - 1
    );
  };

  const handleBestSellerNext = () => {
    setCurrentBestSellerSlide(prev => 
      prev === bestSellerSlides.length - 1 ? 0 : prev + 1
    );
  };

  const heroSlides = [
    {
      id: 1,
      image: Bg1,
      title: "CHRYSALIS FLORIST – KHỞI NGUỒN CHO KHU VƯỜN CỦA BẠN",
      description: "Với Chrysalis Florist, mỗi hạt giống và mầm cây không chỉ là sản phẩm, mà là tình yêu và nguồn cảm hứng thiên nhiên chúng tôi muốn gửi trao đến bạn! Hãy để chúng tôi đồng hành cùng khu vườn của bạn.",
      buttonText: "Khám phá ngay",
      link: "/catalog",
      align: 'left'
    },
    {
      id: 2,
      image: Bg2,
      title: "SẮC MÀU TULIP – ĐÁNH THỨC SỨC SỐNG MÙA XUÂN",
      description: "Mang vẻ đẹp rực rỡ và tươi mới của những cánh đồng hoa Hà Lan vào ngôi nhà bạn. Mỗi đóa Tulip là một nốt nhạc vui tươi, giúp xua tan mệt mỏi và nạp đầy năng lượng tích cực cho không gian sống.",
      buttonText: "Xem bộ sưu tập",
      link: "/product/664300000000000000000243",
      align: 'right'
    },
    {
      id: 3,
      image: Bg3,
      title: "SỐNG XANH AN YÊN – GIỮA LÒNG PHỐ THỊ",
      description: "Biến ngôi nhà thành ốc đảo bình yên với những chậu cây xanh mướt. Không chỉ lọc sạch không khí, cây xanh còn là liệu pháp chữa lành tâm hồn, giúp bạn tìm lại sự cân bằng sau những ngày dài bận rộn.",
      buttonText: "Tìm cây phù hợp",
      link: "/catalog",
      align: 'left'
    },
    {
      id: 4,
      image: Bg4,
      title: "LAN HỒ ĐIỆP – TUYỆT TÁC CỦA SỰ SANG TRỌNG",
      description: "Biểu tượng của sự quý phái và thịnh vượng. Với vẻ đẹp tinh tế cùng sức sống bền bỉ, Lan Hồ Điệp là lựa chọn hoàn hảo để nâng tầm đẳng cấp nội thất hoặc làm món quà ý nghĩa gửi trao tâm tình.",
      buttonText: "Mua ngay",
      link: "/product/664300000000000000000233",
      align: 'right'
    }
  ];

  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroSlides.length]);

  // Mảng màu nền để xoay vòng cho các card sản phẩm
  const archColors = ['hp-pink-bg', 'hp-orange-bg', 'hp-purple-bg', 'hp-green-bg'];
  const ovalGradients = ['hp-red-gradient', 'hp-yellow-gradient', 'hp-purple-gradient', 'hp-green-gradient'];

  // Helper render ảnh
  const getImgSrc = (path) => {
      if (!path) return defaultImg;
      if (path.startsWith('http')) return path;
      return `${BACKEND_URL}${path}`;
  };

  return (
    <div className="home-container">
      {/* --- HERO SECTION --- */}
      <section
        className={`hp-hero hp-align-${heroSlides[currentHeroIndex].align}`}
        style={{
            backgroundImage: `url(${heroSlides[currentHeroIndex].image})`
        }}
      >
        <div className="hp-hero-content">
          <h1>{heroSlides[currentHeroIndex].title}</h1>
          <p>{heroSlides[currentHeroIndex].description}</p>
          <button 
            className="hp-btn-primary" 
            onClick={() => navigate(heroSlides[currentHeroIndex].link)}
          >
            {heroSlides[currentHeroIndex].buttonText} &rarr;
          </button>
        </div>

        <div className="hp-hero-dots">
          {heroSlides.map((_, index) => (
              <span 
                  key={index} 
                  className={`hero-dot ${index === currentHeroIndex ? 'active' : ''}`}
                  onClick={() => setCurrentHeroIndex(index)}
              ></span>
          ))}
        </div>
      </section>

      {/* --- FEATURED PRODUCTS (ARCH SHAPE) --- */}
      <section 
        className="hp-section">
        <h2 className="hp-section-title">Các Loài hoa nổi bật của Chúng tôi</h2>
        
        <div className="hp-product-slider">
          <button className="hp-nav-btn prev" onClick={handleFeaturedPrev}>
              <FaChevronLeft />
          </button>
          
          <div className="hp-product-list">
            {loading ? (
              <p>Đang tải...</p>
            ) : (
              <div className={`hp-slide-container ${featuredSlides.length > 1 ? 'slide-transition' : ''}`}>
                {featuredSlides[currentFeaturedSlide]?.map((product, index) => (
                  <div 
                    key={product._id} 
                    className="hp-product-card"
                    onClick={() => {
                        window.scrollTo(0,0);
                        navigate(`/product/${product._id}`);
                    }}
                  >
                    <div className={`hp-img-wrapper hp-arch ${archColors[index % archColors.length]}`}>
                      <img 
                        src={getImgSrc(product.imageUrl)} 
                        alt={product.name} 
                        onError={(e) => {e.target.src = defaultImg}}
                      />
                    </div>
                    <h3>{product.name}</h3>
                    <p className="hp-price">{product.price?.toLocaleString()}₫</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="hp-nav-btn next" onClick={handleFeaturedNext}>
              <FaChevronRight />
          </button>
        </div>

        {/* Dots indicator cho Featured */}
        {featuredSlides.length > 1 && (
          <div className="hp-slide-dots">
            {featuredSlides.map((_, index) => (
              <span 
                key={index} 
                className={`hp-dot ${index === currentFeaturedSlide ? 'active' : ''}`}
                onClick={() => setCurrentFeaturedSlide(index)}
              ></span>
            ))}
          </div>
        )}
      </section>

      {/* --- BEST SELLERS (OVAL SHAPE) --- */}
      <section className="hp-section hp-best-seller">
        <h2 className="hp-section-title">Các loài hoa bán chạy của Chúng tôi</h2>
        
        <div className="hp-product-slider">
          <button className="hp-nav-btn prev" onClick={handleBestSellerPrev}>
              <FaChevronLeft />
          </button>
          
          <div className="hp-product-list">
            {loading ? (
              <p>Đang tải...</p>
            ) : (
              <div className={`hp-slide-container ${bestSellerSlides.length > 1 ? 'slide-transition' : ''}`}>
                {bestSellerSlides[currentBestSellerSlide]?.map((product, index) => (
                  <div 
                    key={product._id} 
                    className="hp-product-card"
                    style={index % 2 !== 0 ? { marginTop: '60px' } : {}}
                    onClick={() => {
                        window.scrollTo(0,0);
                        navigate(`/product/${product._id}`);
                    }}
                  >
                    <div className={`hp-img-wrapper hp-oval ${ovalGradients[index % ovalGradients.length]}`}>
                      <img 
                        src={getImgSrc(product.imageUrl)} 
                        alt={product.name} 
                        onError={(e) => {e.target.src = defaultImg}}
                      />
                    </div>
                    <h3>{product.name}</h3>
                    <p className="hp-price">{product.price?.toLocaleString()}₫</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="hp-nav-btn next" onClick={handleBestSellerNext}>
              <FaChevronRight />
          </button>
        </div>

        {/* Dots indicator cho Best Seller */}
        {bestSellerSlides.length > 1 && (
          <div className="hp-slide-dots">
            {bestSellerSlides.map((_, index) => (
              <span 
                key={index} 
                className={`hp-dot ${index === currentBestSellerSlide ? 'active' : ''}`}
                onClick={() => setCurrentBestSellerSlide(index)}
              ></span>
            ))}
          </div>
        )}
      </section>

      {/* --- DELIVERY POLICY --- */}
      <section className="hp-policy-section">
        <h2 className="hp-section-title" style={{ 'marginBottom': '20px' }}>CHÍNH SÁCH GIAO HÀNG</h2>
        <div className="hp-divider"></div>
        
        <div className="hp-policy-content">
          <div className="hp-policy-img">
            <img src={flo8} alt="Vase" />
          </div>
          <div className="hp-policy-text">
            <ul>
              <li><strong>Thời gian hoạt động:</strong> Dịch vụ giao hàng hoạt động từ 10:00 đến 19:00. Khung giờ từ 19:00 đến 01:00 sáng chỉ áp dụng cho các đơn hàng đặt trước.</li>
              <li><strong>Phí vận chuyển:</strong> Phí giao hàng được tính dựa trên khoảng cách. Bạn có thể kiểm tra chính xác phí ship đến địa chỉ của mình tại bước thanh toán.</li>
              <li><strong>Thời gian chuẩn bị:</strong> Thời gian giao hàng sớm nhất sẽ phụ thuộc vào độ phức tạp của sản phẩm.</li>
              <li><strong>Lưu ý về giao nhận:</strong> Shipper sẽ chờ người nhận tối đa 15 phút. Quá thời gian này, shop xin phép thu thêm phụ phí chờ đợi. Vui lòng cho phép thời gian giao hàng chênh lệch (đến trễ) tối đa 15 phút do điều kiện giao thông.</li>
            </ul>
          </div>
        </div>

      </section>

      <section className="hp-term-section">
        <div className="hp-features-grid">
          <div className="hp-feature-item">
            <FaCheckCircle className="hp-icon" />
            <p>Cam kết cây giống<br/>khỏe mạnh</p>
          </div>
          <div className="hp-feature-item">
            <FaClock className="hp-icon" />
            <p>Giao hàng<br/>trong ngày</p>
          </div>
          <div className="hp-feature-item">
            <FaMapPin className="hp-icon" />
            <p>Giao hàng<br/>nội thành & ngoại ô</p>
          </div>
          <div className="hp-feature-item">
            <FaCamera className="hp-icon" />
            <p>Gửi ảnh & video thực tế<br/>trước khi giao</p>
          </div>
        </div>
      </section>

      {/* --- GALLERY --- */}
      <section className="hp-gallery-section">
        <h2 className="hp-section-title hp-text-left">SẮC HOA CHRYSALIS – BỪNG SÁNG KHÔNG GIAN SỐNG</h2>
        <div className="hp-gallery-grid">
          <img src={flo9} alt="Gallery 1" />
          <img src={flo10} alt="Gallery 2" />
          <img src={flo11} alt="Gallery 3" />
          <img src={flo12} alt="Gallery 4" />
          <img src={flo13} alt="Gallery 5" />
          <img src={flo14} alt="Gallery 6" />
        </div>
      </section>

      {/* --- REVIEWS --- */}
      <section className="hp-review-section">
        <h2 
          className="hp-section-title"
          style={{ 'marginBottom': '20px' }}
        >
          ĐÁNH GIÁ CỦA KHÁCH HÀNG
        </h2>
        <div className="hp-divider"></div>
        
        <div className="hp-review-list">
          <div className="hp-review-card">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="hp-avatar" />
            <h4>Minh Thư</h4>
            <div className="hp-stars">★★★★★</div>
            <p>"Đã mua nhiều nơi nhưng ưng nhất cây giống ở đây. Chậu Hồng Cổ Hải Phòng mình nhận được rễ rất khỏe, không bị vỡ bầu. Uy tín!"</p>
          </div>
          
          <div className="hp-review-card hp-highlight">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="hp-avatar" />
            <h4>Hoàng Nam</h4>
            <div className="hp-stars">★★★★★</div>
            <p>"Dịch vụ giao hàng tuyệt vời. Mình cần gấp chậu Hồng Môn tặng khai trương lúc tối muộn, shop vẫn hỗ trợ giao kịp thời gian. Cây đẹp, sang trọng."</p>
          </div>

          <div className="hp-review-card">
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="User" className="hp-avatar" />
            <h4>Ngọc Lan</h4>
            <div className="hp-stars">★★★★★</div>
            <p>"Cực kỳ thích tính năng AR của app này! Nhìn trên điện thoại sao là cây về y hệt vậy, không lo bị lệch tông nội thất."</p>
          </div>
        </div>

        <div className="hp-review-dots-container">
          <span className="hp-review-dot"></span>
          <span className="hp-review-dot active"></span> {/* Dot giữa to hơn do card giữa highlight */}
          <span className="hp-review-dot"></span>
        </div>
      </section>

      {/* --- FOOTER CTA --- */}
      <section className="hp-footer-cta">
        <p className="hp-footer-cta-text">Sẵn sàng kiến tạo khu vườn trong mơ của bạn chưa?</p>
        <button 
          className="hp-btn-secondary" 
          onClick={() => {
            window.scrollTo(0, 0);
            navigate('/catalog')
          }}
        >
          Khám phá ngay
        </button>
      </section>

      <Footer />
    </div>
  );
};

export default Homepage;