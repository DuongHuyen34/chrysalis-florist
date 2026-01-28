// src/pages/SearchResultsPage.jsx (Ví dụ)

import React, { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { API } from '../api';
import Header from './Layout/Header';
import Footer from './Layout/Footer';
import BookCard from './Catalog/BookCard'; // Component để hiển thị 1 cuốn sách

function SearchResultsPage() {
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q'); // Từ khóa tìm kiếm
    
    // 1. Dùng useState để quản lý books và loading
    // Khởi tạo books từ state được truyền vào (nếu có)
    const [books, setBooks] = useState(location.state?.results || []); 
    const [loading, setLoading] = useState(false); 

    // 2. Logic Refetch khi tải lại trang hoặc query thay đổi
    useEffect(() => {
        // Chỉ refetch nếu chưa có dữ liệu VÀ có query trong URL
        if (books.length === 0 && query) {
            setLoading(true);
            const fetchResults = async () => {
                try {
                    const response = await API.get(`/books/search?q=${query}`);
                    setBooks(response.data);
                } catch (error) {
                    console.error("❌ Lỗi refetch kết quả tìm kiếm:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchResults();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query]); // Re-run khi query thay đổi

    // Tùy chọn: Đảm bảo trang cuộn lên đầu khi tải
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="search-results-container">
            <Header />
            <main className="search-results-main">
                
                <h2 className="results-title">
                    🔎 Kết quả tìm kiếm cho: **"{query}"** ({loading ? 'Đang tải...' : books.length} kết quả)
                </h2>

                <hr className="results-divider" />
                
                <div className="books-grid">
                    {loading ? (
                        <p className="loading-message">Đang tải kết quả...</p>
                    ) : books.length > 0 ? (
                        books.map((book) => (
                            <BookCard 
                                key={book._id} 
                                book={book}
                            />
                        ))
                    ) : (
                        <p className="no-results-message">
                            Không tìm thấy cuốn sách nào khớp với từ khóa **"{query}"**.
                        </p>
                    )}
                </div>

            </main>
            <Footer />
        </div>
    );
}

export default SearchResultsPage;