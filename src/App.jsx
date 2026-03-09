import React, { useState ,useEffect} from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store } from './redux/store';
import { login, signup, logout, addToCart, updateQty, removeItem, clearCart ,setProducts} from './redux/action';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import UserProfilePage from './pages/UserProfilePage';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

// --- UTILITY FUNCTION ---
// Formats the already-converted number with standard Indian commas
const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(price);
};

// --- APP ENTRY POINT ---
export default function App() {

  <>

  
<Navbar/>
<AuthPage/>
<UserProfilePage/>
<HomePage/>
<ProductPage/>
<CartPage/>
<CheckoutPage/>

  </>
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="min-h-screen font-sans bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/profile" element={<UserProfilePage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </Provider>
  );
}