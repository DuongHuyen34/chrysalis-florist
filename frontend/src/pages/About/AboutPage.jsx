import React from 'react';
import { useNavigate } from "react-router-dom";
import './AboutPage.css';
import Footer from "../Layout/Footer";
import heroBg from '../../assets/flowers/tulips_Bg.png';
import iconSeed from '../../assets/flowers/icon_hoa_.png';
import iconSupport from '../../assets/flowers/icon_loa.png';
import iconShip from '../../assets/flowers/icon_giao.png';
import galleryImg1 from '../../assets/flowers/img1.png';
import galleryImg2 from '../../assets/flowers/img3.png';
import galleryImg3 from '../../assets/flowers/img4.png';
import galleryImg4 from '../../assets/flowers/img2.png';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* === 1. HERO SECTION === */}
      <section className="abp-hero-section">
        <div className="abp-hero-bg-overlay" style={{backgroundImage: `url(${heroBg})`}}></div>
        <div className="abp-hero-content">
          <p className="abp-hero-subtitle">BẠN CÓ TÒ MÒ HAY KHÔNG?</p>
          <h1 className="abp-hero-title">
            Nơi mầm xanh <br /> hóa thành kiệt tác
          </h1>
          <p className="abp-hero-desc">Cùng Chrysalis tìm hiểu về câu chuyện của thiên nhiên nhé</p>
        </div>
      </section>

      {/* === 2. STORY SECTION === */}
      <section className="abp-story-section" id="about">
        <div className="abp-content-container">
          <h2 className="abp-section-title">Câu chuyện về chúng tôi</h2>
          <p className="abp-section-description">
            Lấy cảm hứng từ vẻ đẹp hoang sơ và yên bình của thiên nhiên. 
            Chúng tôi chuyên cung cấp hạt giống chất lượng cao để bạn tự tay vun trồng niềm vui, 
            kết nối lại với những giá trị thuần khiết nhất.
          </p>

          <div className="abp-features-row">
            <div className="abp-feature-item">
              <div className="abp-icon-wrapper">
                <img src={iconSeed} alt="Hạt giống" />
              </div>
              <h3>Triết lý chúng tôi theo đuổi</h3>
              <p>Hướng tới các sản phẩm hạt giống thuần chủng, tỷ lệ nảy mầm cao và an toàn.</p>
            </div>
            <div className="abp-feature-item">
              <div className="abp-icon-wrapper">
                <img src={iconSupport} alt="Hỗ trợ" />
              </div>
              <h3>Khách hàng là trung tâm</h3>
              <p>Mọi hoạt động tư vấn và hỗ trợ kỹ thuật đều đặt trải nghiệm của bạn lên hàng đầu.</p>
            </div>
            <div className="abp-feature-item">
              <div className="abp-icon-wrapper">
                <img src={iconShip} alt="Bền vững" />
              </div>
              <h3>Giao hàng nhanh</h3>
              <p>Nhận hàng nhanh chóng, an tâm mua sắm, không lo chậm trễ.</p>
            </div>
          </div>
        </div>
      </section>

      {/* === 3. GALLERY SECTION */}
      <section className="abp-gallery-section">
        <div className="abp-content-container">
          <h2 className="abp-section-title abp-sm-margin">Sản phẩm chủ đạo</h2>
          
          <div className="abp-gallery-grid">
            <div className="abp-gallery-col">
              <div className="abp-img-card abp-tall">
                <img src={galleryImg1} alt="Hoa 1" />
              </div>
            </div>
            <div className="abp-gallery-col abp-middle-stack">
              <div className="abp-img-card abp-wide">
                <img src={galleryImg2} alt="Hoa 2" />
              </div>
              <div className="abp-img-card abp-wide">
                <img src={galleryImg3} alt="Hoa 3" />
              </div>
            </div>
            <div className="abp-gallery-col">
              <div className="abp-img-card abp-tall">
                <img src={galleryImg4} alt="Hoa 4" />
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* === 4. CTA SECTION (Section riêng cho nút bấm) === */}
      <section className="abp-cta-section">
         <div className="abp-content-container">
            <div className="abp-cta-wrapper">
               <button 
                  className="abp-cta-btn"
                  onClick={() => {
                    window.scrollTo(0, 0);
                    navigate('/catalog')
                  }}
                >
                  Khám Phá Ngay <span>&rarr;</span>
               </button>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;