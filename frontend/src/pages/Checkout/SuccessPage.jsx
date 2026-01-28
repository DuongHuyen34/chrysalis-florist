import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheck, FaArrowRight, FaHouse } from 'react-icons/fa6';
import './SuccessPage.css'; // Import file CSS

const SuccessPage = () => {
    const navigate = useNavigate();

    return (
        <div className="success-wrapper">
            <div className="success-card">
                <div className="success-icon-container">
                    <div className="success-icon-circle">
                        <FaCheck className="success-check-mark" />
                    </div>
                    <div className="ok-pulse-ring"></div>
                </div>

                <h1 className="success-title">Đặt hàng thành công!</h1>
                
                <div className="success-message">
                    <p>Cảm ơn bạn đã tin tưởng <strong>Chrysalis Florist</strong>.</p>
                    <p>Chúng tôi đã nhận được yêu cầu và sẽ liên hệ để xác nhận đơn hàng trong thời gian sớm nhất.</p>
                </div>

                <div className="success-actions">
                    <button 
                        className="ok-btn-primary" 
                        onClick={() => navigate('/')}
                    >
                        <FaHouse /> Quay lại trang chủ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SuccessPage;