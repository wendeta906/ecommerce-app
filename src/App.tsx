import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalStyle } from './styles/globalStyles';
import { AppProvider } from './context/AppContext';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import ShippingInfoPage from './pages/ShippingInfoPage';
import ShippingMethodPage from './pages/ShippingMethodPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentConfirmation from './pages/PaymentConfirmation';

const App: React.FC = () => {
  return (
    <AppProvider>
      <GlobalStyle />
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/shipping-info" element={<ShippingInfoPage />} />
          <Route path="/shipping-method" element={<ShippingMethodPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<PaymentConfirmation />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;