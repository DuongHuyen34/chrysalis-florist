// import React, { useEffect, useState } from 'react';
// import { getLogStatistics } from '../../api';
// import './AdminLogs.css';

// const AdminLogs = () => {
//     const [logs, setLogs] = useState([]);
//     const [stats, setStats] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const res = await getLogStatistics();
//                 if (res.data && res.data.success) {
//                     setLogs(res.data.data.logs);
//                     setStats(res.data.data.stats);
//                 }
//             } catch (error) {
//                 console.error("Lỗi tải logs:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchData();
//     }, []);

//     if (loading) return <div>Đang tải thống kê...</div>;

//     return (
//         <div className="admin-logs-container" style={{ padding: '20px' }}>
//             <h2>Thống kê hành vi người dùng</h2>
            
//             {/* 1. Biểu đồ/Thẻ thống kê nhanh */}
//             <div className="stats-summary" style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
//                 {stats.map((item) => (
//                     <div key={item._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', minWidth: '150px' }}>
//                         <h3>{item._id}</h3>
//                         <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#B93131' }}>{item.count}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* 2. Bảng chi tiết */}
//             <h3>Nhật ký chi tiết (100 hành vi gần nhất)</h3>
//             <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
//                 <thead>
//                     <tr style={{ background: '#f4f4f4' }}>
//                         <th>Thời gian</th>
//                         <th>Người dùng</th>
//                         <th>Hành động</th>
//                         <th>Chi tiết</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {logs.map((log) => (
//                         <tr key={log._id}>
//                             <td>{new Date(log.createdAt).toLocaleString('vi-VN')}</td>
//                             <td>
//                                 {log.user ? (
//                                     <>
//                                         <strong>{log.user.name}</strong><br/>
//                                         <small>{log.user.email}</small>
//                                     </>
//                                 ) : 'Khách (Chưa login)'}
//                             </td>
//                             <td>
//                                 <span className={`badge badge-${log.actionType}`}>{log.actionType}</span>
//                             </td>
//                             <td>{log.description}</td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default AdminLogs;

// AdminLogs.js - Phiên bản cải thiện
import React, { useEffect, useState } from 'react';
import { getLogStatistics } from '../../api';
import './AdminLogs.css';

const AdminLogs = () => {
    const [logs, setLogs] = useState([]);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getLogStatistics();
                if (res.data && res.data.success) {
                    setLogs(res.data.data.logs);
                    setStats(res.data.data.stats);
                }
            } catch (error) {
                console.error("Lỗi tải logs:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Format số liệu thống kê để hiển thị
    const formatStatLabel = (label) => {
        const labelMap = {
            'LOGIN': 'Đăng nhập',
            'VIEW_PRODUCT': 'Xem sản phẩm',
            'ADD_TO_CART': 'Thêm vào giỏ',
            'CHECKOUT': 'Thanh toán',
            'LOGOUT': 'Đăng xuất'
        };
        return labelMap[label] || label;
    };

    if (loading) return (
        <div className="loading-container">
            <div className="loading-spinner"></div>
        </div>
    );

    return (
        <div className="admin-logs-container">
            <h2>📊 Thống kê hành vi người dùng - Chrysalis Shop</h2>
            
            {/* Phần thống kê nhanh */}
            <div className="stats-summary">
                {stats.map((item) => (
                    <div key={item._id}>
                        <h3>{formatStatLabel(item._id)}</h3>
                        <p>{item.count}</p>
                    </div>
                ))}
            </div>

            {/* Bảng chi tiết */}
            <h3>📋 Nhật ký hoạt động (100 hành vi gần nhất)</h3>
            <table>
                <thead>
                    <tr>
                        <th>Thời gian</th>
                        <th>Người dùng</th>
                        <th>Hành động</th>
                        <th>Chi tiết</th>
                    </tr>
                </thead>
                <tbody>
                    {logs.length > 0 ? logs.map((log) => (
                        <tr key={log._id}>
                            <td>
                                <strong>{new Date(log.createdAt).toLocaleDateString('vi-VN')}</strong><br/>
                                <small>{new Date(log.createdAt).toLocaleTimeString('vi-VN')}</small>
                            </td>
                            <td>
                                <div className="user-info">
                                    {log.user ? (
                                        <>
                                            <strong>{log.user.name}</strong>
                                            <small>{log.user.email}</small>
                                        </>
                                    ) : 'Khách (Chưa đăng nhập)'}
                                </div>
                            </td>
                            <td>
                                <span className={`badge badge-${log.actionType}`}>
                                    {formatStatLabel(log.actionType)}
                                </span>
                            </td>
                            <td>{log.description || 'Không có mô tả'}</td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan="4" style={{textAlign: 'center', padding: '40px'}}>
                                Không có dữ liệu hành vi nào được ghi nhận
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
            
            {/* Thông tin footer */}
            <div style={{
                marginTop: '20px',
                fontSize: '12px',
                color: 'var(--chrysalis-accent)',
                textAlign: 'center',
                padding: '10px',
                borderTop: '1px solid rgba(157, 123, 93, 0.1)'
            }}>
                <i>Hệ thống ghi nhận tự động hành vi người dùng trên Chrysalis Shop</i>
            </div>
        </div>
    );
};

export default AdminLogs;