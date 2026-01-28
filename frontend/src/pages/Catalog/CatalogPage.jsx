// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Header from "../Layout/Header";
// import Footer from "../Layout/Footer";
// import "./CatalogPage.css";
// import { FaSearch, FaShoppingBag } from "react-icons/fa";

// import catalogBg from "../../assets/flowers/spring.jpg";
// import flo1 from '../../assets/flowers/Pelargonium.png';
// import flo2 from '../../assets/flowers/hoa_dong_tien.png';
// import flo3 from '../../assets/flowers/lan_ho_diep.png';
// import flo4 from '../../assets/flowers/tulips.png';
// import flo5 from '../../assets/flowers/Paeonia_lactiflora.png';
// import flo6 from '../../assets/flowers/Hyacinthus_orientalis.png';

// const BooksPage = () => {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");

//   const flowers = [
//     { id: 1, title: "Phong Lữ Thảo", price: "180.000đ", image: flo1, category: "Pot", color: "#FFC0CB" }, // Pink
//     { id: 2, title: "Hoa Đồng Tiền", price: "180.000đ", image: flo2, category: "Pot", color: "#FFD700" }, // Gold
//     { id: 3, title: "Lan Hồ Điệp", price: "180.000đ", image: flo3, category: "Orchid", color: "#E6E6FA" }, // Lavender
//     { id: 4, title: "Tulip Hà Lan", price: "180.000đ", image: flo4, category: "Cut", color: "#FF69B4" }, // HotPink
//     { id: 5, title: "Mẫu Đơn Trắng", price: "180.000đ", image: flo5, category: "Cut", color: "#F0FFF0" }, // Honeydew
//     { id: 6, title: "Dạ Lan Hương", price: "180.000đ", image: flo6, category: "Pot", color: "#DDA0DD" }, // Plum
//   ];

//   const categories = [
//     { value: "all", label: "Tất cả" },
//     { value: "Pot", label: "Hoa Chậu" },
//     { value: "Cut", label: "Hoa Cắt Cành" },
//     { value: "Orchid", label: "Lan Hồ Điệp" },
//     { value: "Gift", label: "Quà Tặng" },
//   ];

//   // Logic lọc sản phẩm
//   const filteredFlowers = flowers.filter((flower) => {
//     const matchesSearch = flower.title.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === "all" || flower.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   return (
//     <div className="catalog-page">
//       <Header />
      
//       <main className="catalog-main">
//         {/* --- HERO SECTION (Chủ đề Hoa) --- */}
//         <section className="catalog-hero" style={{ '--catalog-bg': `url(${catalogBg})` }}>
//           <div className="ctp-hero-content">
//             <h1 className="ctp-hero-title">
//               <span className="ctp-title-line ctp-highlight">Thế giới Hoa rực Rỡ</span>
//             </h1>
//             <p className="ctp-hero-subtitle">
//               Khám phá bộ sưu tập hoa tươi và cây cảnh độc đáo, mang thiên nhiên vào không gian sống của bạn.
//             </p>
            
//             {/* Search Bar */}
//             <div className="ctp-hero-search-box">
//               <FaSearch className="ctp-search-icon" />
//               <input
//                 type="text"
//                 placeholder="Tìm kiếm loài hoa bạn yêu thích..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
//         </section>

//         {/* --- MAIN PRODUCT GRID (Thay thế Shelves) --- */}
//         <section className="catalog-content">
//           <div className="ctp-container">
            
//             {/* Filter Buttons */}
//             <div className="ctp-category-filters">
//               {categories.map((cat) => (
//                 <button
//                   key={cat.value}
//                   className={`ctp-filter-btn ${selectedCategory === cat.value ? "active" : ""}`}
//                   onClick={() => setSelectedCategory(cat.value)}
//                 >
//                   {cat.label}
//                 </button>
//               ))}
//             </div>

//             {/* Product Grid */}
//             <div className="ctp-product-grid">
//               {filteredFlowers.map((flower) => (
//                 <div key={flower.id} className="ctp-product-card">
//                   <div className="ctp-product-img-wrapper">
//                     <img src={flower.image} alt={flower.title} />
//                   </div>

//                   {/* Info Area */}
//                   <div className="ctp-product-info">
//                     <h3 className="ctp-product-title">{flower.title}</h3>
//                     <p className="ctp-product-price">{flower.price}</p>
                    
//                     <button className="ctp-add-to-cart-btn" onClick={() => navigate('/cart')}>
//                       <FaShoppingBag className="ctp-btn-icon" /> Add to Cart
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {filteredFlowers.length === 0 && (
//               <div className="ctp-no-results">
//                 <p>Không tìm thấy sản phẩm phù hợp.</p>
//               </div>
//             )}

//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default BooksPage;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Footer from "../Layout/Footer";
// import "./CatalogPage.css";
// import { FaSearch, FaShoppingBag, FaArrowRight } from "react-icons/fa";

// import catalogBg from "../../assets/flowers/spring.jpg";
// import flo1 from '../../assets/flowers/Pelargonium.png';
// import flo2 from '../../assets/flowers/hoa_dong_tien.png';
// import flo3 from '../../assets/flowers/lan_ho_diep.png';
// import flo4 from '../../assets/flowers/tulips.png';
// import flo5 from '../../assets/flowers/Paeonia_lactiflora.png';
// import flo6 from '../../assets/flowers/Hyacinthus_orientalis.png';

// const CatalogPage = () => {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
  
//   // 1. State cho Load More và Hover 3D
//   const [visibleCount, setVisibleCount] = useState(6);
//   const [hoveredProductId, setHoveredProductId] = useState(null);

//   const flowers = [
//     { id: 1, title: "Phong Lữ Thảo", price: "180.000đ", image: flo1, category: "Pot", model3dUrl: "/3d_models/pelargonium1.glb" }, 
//     { id: 2, title: "Hoa Đồng Tiền", price: "180.000đ", image: flo2, category: "Pot", model3dUrl: "/3d_models/gerbera_with_daisies2.glb" },
//     { id: 3, title: "Lan Hồ Điệp", price: "180.000đ", image: flo3, category: "Orchid", model3dUrl: "/3d_models/phalaenopsis3.glb" },
//     { id: 4, title: "Tulip Hà Lan", price: "180.000đ", image: flo4, category: "Cut", model3dUrl: "/3d_models/tulips_bouquet4.glb" },
//     { id: 5, title: "Mẫu Đơn Trắng", price: "180.000đ", image: flo5, category: "Cut", model3dUrl: "/3d_models/pivoines_de_chine5.glb" },
//     { id: 6, title: "Dạ Lan Hương", price: "180.000đ", image: flo6, category: "Pot", model3dUrl: "/3d_models/hyacinth_flower6.glb" },
//     // Thêm các sản phẩm demo để test nút Load More
//     { id: 7, title: "Hoa Hồng Leo", price: "250.000đ", image: flo1, category: "Pot", model3dUrl: "/3d_models/pivoines_de_chine5.glb" },
//     { id: 8, title: "Cẩm Tú Cầu", price: "300.000đ", image: flo2, category: "Pot", model3dUrl: "/3d_models/hyacinth_flower6.glb" },
//   ];

//   const categories = [
//     { value: "all", label: "Tất cả" },
//     { value: "Pot", label: "Hoa Chậu" },
//     { value: "Cut", label: "Hoa Cắt Cành" },
//     { value: "Orchid", label: "Lan Hồ Điệp" },
//     { value: "Gift", label: "Quà Tặng" },
//   ];

//   // Logic lọc sản phẩm
//   const filteredFlowers = flowers.filter((flower) => {
//     const matchesSearch = flower.title.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === "all" || flower.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   // 1. Logic cắt danh sách hiển thị
//   const visibleFlowers = filteredFlowers.slice(0, visibleCount);

//   // Hàm load more
//   const handleLoadMore = () => {
//     setVisibleCount(prev => prev + 6);
//   };

//   return (
//     <div className="catalog-page">

//       <main className="catalog-main">
//         {/* HERO SECTION giữ nguyên */}
//         <section className="catalog-hero" style={{ '--catalog-bg': `url(${catalogBg})` }}>
//           <div className="ctp-hero-content">
//             <h1 className="ctp-hero-title">
//               <span className="ctp-title-line ctp-highlight">Thế giới Hoa rực Rỡ</span>
//             </h1>
//             <p className="ctp-hero-subtitle">
//               Khám phá bộ sưu tập hoa tươi và cây cảnh độc đáo, mang thiên nhiên vào không gian sống của bạn.
//             </p>
//             <div className="ctp-hero-search-box">
//               <FaSearch className="ctp-search-icon" />
//               <input
//                 type="text"
//                 placeholder="Tìm kiếm loài hoa bạn yêu thích..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
//         </section>

//         {/* MAIN CONTENT */}
//         <section className="catalog-content">
//           <div className="ctp-container">
            
//             <div className="ctp-category-filters">
//               {categories.map((cat) => (
//                 <button
//                   key={cat.value}
//                   className={`ctp-filter-btn ${selectedCategory === cat.value ? "active" : ""}`}
//                   onClick={() => {
//                       setSelectedCategory(cat.value);
//                       setVisibleCount(6); // Reset về 6 khi đổi danh mục
//                   }}
//                 >
//                   {cat.label}
//                 </button>
//               ))}
//             </div>

//             {/* Product Grid */}
//             <div className="ctp-product-grid">
//               {visibleFlowers.map((flower) => (
//                 <div 
//                     key={flower.id} 
//                     className="ctp-product-card"
//                     // 3. Sự kiện Hover để hiện 3D
//                     onMouseEnter={() => setHoveredProductId(flower.id)}
//                     onMouseLeave={() => setHoveredProductId(null)}
//                 >
//                   <div className="ctp-product-img-wrapper">
//                     {/* 3. Logic hiển thị 3D Model khi hover */}
//                     {hoveredProductId === flower.id ? (
//                         /* Lưu ý: Bạn cần thêm script model-viewer vào index.html */
//                         <model-viewer
//                             src={flower.model3dUrl}
//                             poster={flower.image}
//                             alt={flower.title}
//                             auto-rotate
//                             camera-controls
//                             ar
//                             shadow-intensity="1"
//                             style={{width: '100%', height: '100%'}}
//                         ></model-viewer>
//                     ) : (
//                         <img src={flower.image} alt={flower.title} />
//                     )}

//                     <div 
//                       className="view-details-tag" 
//                       onClick={() => navigate(`/product/${flower.id}`)}
//                     >
//                         Xem chi tiết <FaArrowRight style={{marginLeft: '5px', fontSize: '12px'}}/>
//                     </div>
//                   </div>

//                   <div className="ctp-product-info">
//                     <h3 className="ctp-product-title">{flower.title}</h3>
//                     <p className="ctp-product-price">{flower.price}</p>
                    
//                     <button 
//                         className="ctp-add-to-cart-btn" 
//                         onClick={(e) => {
//                             e.stopPropagation();
//                             navigate('/cart');
//                         }}
//                     >
//                       <FaShoppingBag className="ctp-btn-icon" /> Add to Cart
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Thông báo nếu không có kết quả */}
//             {filteredFlowers.length === 0 && (
//               <div className="ctp-no-results">
//                 <p>Không tìm thấy sản phẩm phù hợp.</p>
//               </div>
//             )}

//             {/* 1. Nút Load More */}
//             {visibleCount < filteredFlowers.length && (
//                 <div className="ctp-load-more-container">
//                     <button className="ctp-load-more-btn" onClick={handleLoadMore}>
//                         Xem thêm sản phẩm
//                     </button>
//                 </div>
//             )}

//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default CatalogPage;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, getCategories, addToCart } from "../../api"; 
import Footer from "../Layout/Footer";
import "./CatalogPage.css";
import { FaSearch, FaShoppingBag, FaArrowRight } from "react-icons/fa";
import catalogBg from "../../assets/flowers/spring.jpg";

import defaultImg from '../../assets/flowers/flower.png';

const BACKEND_URL = 'http://localhost:5000';

const CatalogPage = () => {
  const navigate = useNavigate();

  // --- STATE QUẢN LÝ DỮ LIỆU ---
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- STATE UI & FILTER ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [hoveredProductId, setHoveredProductId] = useState(null);

  // GỌI API LẤY DỮ LIỆU KHI VÀO TRANG
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Gọi song song cả 2 API để tiết kiệm thời gian
        const [productsRes, categoriesRes] = await Promise.all([
            getProducts(),
            getCategories()
        ]);

        if (productsRes.data && productsRes.data.success) {
            setProducts(productsRes.data.data);
        }

        if (categoriesRes.data && categoriesRes.data.success) {
            setCategories(categoriesRes.data.data);
        }

      } catch (error) {
        console.error("Lỗi tải dữ liệu Catalog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // LOGIC LỌC SẢN PHẨM (Client-side Filtering)
  const filteredProducts = products.filter((product) => {
    // Lọc theo tên (Search)
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Lọc theo danh mục (Category)
    let matchesCategory = true;
    if (selectedCategory !== "all") {
        // product.category có thể là object (nếu populate) hoặc string ID
        const productCatId = product.category?._id || product.category;
        matchesCategory = productCatId === selectedCategory;
    }

    return matchesSearch && matchesCategory;
  });

  // Cắt danh sách để hiển thị (Load More)
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  // XỬ LÝ THÊM VÀO GIỎ
  const handleAddToCart = async (e, product) => {
      e.stopPropagation(); // Ngăn chặn click vào thẻ sản phẩm
      
      const token = localStorage.getItem('token');
      if (!token) {
          alert("Vui lòng đăng nhập để mua hàng!");
          navigate('/login');
          return;
      }

      try {
          await addToCart({ 
            productId: product._id, 
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            qty: 1,
          });
          
          alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
          window.location.reload();
      } catch (error) {
          console.error("Lỗi thêm giỏ hàng:", error);
          alert("Có lỗi xảy ra, vui lòng thử lại.");
      }
  };

  return (
    <div className="catalog-page">
      
      <main className="catalog-main">
        {/* HERO SECTION */}
        <section className="catalog-hero" style={{ '--catalog-bg': `url(${catalogBg})` }}>
          <div className="ctp-hero-content">
            <h1 className="ctp-hero-title">
              <span className="ctp-title-line ctp-highlight">Thế giới Hoa rực Rỡ</span>
            </h1>
            <p className="ctp-hero-subtitle">
              Khám phá bộ sưu tập hoa tươi và cây cảnh độc đáo, mang thiên nhiên vào không gian sống của bạn.
            </p>
            <div className="ctp-hero-search-box">
              <FaSearch className="ctp-search-icon" />
              <input
                type="text"
                placeholder="Tìm kiếm loài hoa bạn yêu thích..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="catalog-content">
          <div className="ctp-container">
            
            {/* 5. HIỂN THỊ DANH MỤC TỪ API */}
            <div className="ctp-category-filters">
              {/* Nút Tất cả */}
              <button
                className={`ctp-filter-btn ${selectedCategory === "all" ? "active" : ""}`}
                onClick={() => {
                    setSelectedCategory("all");
                    setVisibleCount(6);
                }}
              >
                Tất cả
              </button>

              {/* Các nút danh mục động */}
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  className={`ctp-filter-btn ${selectedCategory === cat._id ? "active" : ""}`}
                  onClick={() => {
                      setSelectedCategory(cat._id); // Lưu _id để lọc
                      setVisibleCount(6);
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* 6. HIỂN THỊ DANH SÁCH SẢN PHẨM */}
            {loading ? (
                <div style={{textAlign: 'center', padding: '40px'}}>Đang tải dữ liệu...</div>
            ) : (
                <div className="ctp-product-grid">
                {visibleProducts.map((flower) => (
                    <div 
                        key={flower._id} 
                        className="ctp-product-card"
                        onMouseEnter={() => setHoveredProductId(flower._id)}
                        onMouseLeave={() => setHoveredProductId(null)}
                        // Chuyển hướng sang trang chi tiết với ID thật
                        onClick={() => navigate(`/product/${flower._id}`)}
                    >
                    <div className="ctp-product-img-wrapper">
                        {/* Logic hiển thị 3D Model khi hover (nếu có model3dUrl) */}
                        {hoveredProductId === flower._id && flower.model3dUrl ? (
                            <model-viewer
                                src={`${BACKEND_URL}${flower.model3dUrl}`}
                                poster={`${BACKEND_URL}${flower.imageUrl}`}
                                alt={flower.name}
                                auto-rotate
                                camera-controls
                                ar
                                shadow-intensity="1"
                                style={{width: '100%', height: '100%'}}
                            ></model-viewer>
                        ) : (
                            <img 
                              src={flower.imageUrl ? `${BACKEND_URL}${flower.imageUrl}` : defaultImg} 
        
                              alt={flower.name} 
                              
                              onError={(e) => {
                                  e.target.onerror = null; 
                                  e.target.src = defaultImg;
                              }}
                            />
                        )}

                        <div className="view-details-tag">
                            Xem chi tiết <FaArrowRight style={{marginLeft: '5px', fontSize: '12px'}}/>
                        </div>
                    </div>

                    <div className="ctp-product-info">
                        <h3 className="ctp-product-title">{flower.name}</h3>
                        <p className="ctp-product-price">
                            {flower.price ? flower.price.toLocaleString() : 0}đ
                        </p>
                        
                        <button 
                            className="ctp-add-to-cart-btn" 
                            onClick={(e) => handleAddToCart(e, flower)}
                        >
                        <FaShoppingBag className="ctp-btn-icon" /> Thêm vào giỏ
                        </button>
                    </div>
                    </div>
                ))}
                </div>
            )}

            {/* Thông báo nếu không có kết quả */}
            {!loading && filteredProducts.length === 0 && (
              <div className="ctp-no-results">
                <p>Không tìm thấy sản phẩm phù hợp.</p>
              </div>
            )}

            {/* Nút Load More */}
            {visibleCount < filteredProducts.length && (
                <div className="ctp-load-more-container">
                    <button className="ctp-load-more-btn" onClick={handleLoadMore}>
                        Xem thêm sản phẩm
                    </button>
                </div>
            )}

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CatalogPage;