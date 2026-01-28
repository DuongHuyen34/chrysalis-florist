

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import HomePage from './pages/HomePage';
// import { LanguageProvider } from './contexts/LanguageContext';
// // import BookReaderPage from './pages/BookReaderPage';
// // import BookDetailPage from './pages/BookDetailPage';
// import './App.css';

// function App() {
//   return (
//     <LanguageProvider>
//       <Router>
//         <div className="App">
//           <Routes>
//             <Route path="/" element={<HomePage />} />
//             {/* <Route path="/bookreader" element={<BookReaderPage />} />
//             <Route path="/bookdetail" element={<BookDetailPage />} /> */}
//           </Routes>
//         </div>
//       </Router>
//     </LanguageProvider>
//   );
// }

// export default App;

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from './ErrorBoundary';
import { AuthProvider } from './contexts/AuthProvider';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import "./App.css";

import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import SigninPage from "./pages/Auth/SigninPage";
import ForgotPass from "./pages/Auth/ForgotPass";
import Verify from "./pages/Auth/Verify";
import CreateNewPass from "./pages/Auth/CreateNewPass";
import HomePage from './pages/Home/HomePage';
import SupportPage from './pages/Support/SupportPage';
import CatalogPage from './pages/Catalog/CatalogPage';
import ProductDetail from "./pages/Catalog/ProductDetail";
import AccountPage from './pages/Home/AccountPage';
// import SearchResultsPage from './pages/SearchResultsPage';
import CheckoutPage from './pages/Checkout/CheckoutPage';
import AboutPage from './pages/About/AboutPage';

import Header from './pages/Layout/Header';
import CartPage from './pages/Checkout/CartPage';
import SuccessPage from './pages/Checkout/SuccessPage';
import AdminLogs from './pages/Admin/AdminLogs';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  return (
    <ErrorBoundary>
      <AuthProvider>
        <LanguageProvider> 
          <CartProvider>
            <Router>
              <div className="app-container">
                <Header 
                  onOpenCart={() => {
                    console.log("App: Đang mở giỏ hàng...");
                    setIsCartOpen(true)
                  }}
                  cartCount={cartCount} 
                />
                <Routes>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/signin" element={<SigninPage />} />
                  <Route path="/forgotpass" element={<ForgotPass />} />
                  <Route path="/verify" element={<Verify />} />
                  <Route path="/createnewpass" element={<CreateNewPass />} />
                  <Route path="/" element={<HomePage />} />
                  <Route path="/catalog" element={<CatalogPage />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/support" element={<SupportPage />} />
                  <Route path="/account" element={<AccountPage />} />
                  <Route path='/checkout' element={<CheckoutPage />} />
                  <Route path='/ok' element={<SuccessPage />} />
                  <Route path="/admin/logs" element={<AdminLogs />} />
                </Routes>
                <CartPage 
                  isOpen={isCartOpen} 
                  onClose={() => setIsCartOpen(false)} 
                  setCartCount={setCartCount}
                />
              </div>
            </Router>
          </CartProvider> 
        </LanguageProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;