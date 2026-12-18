import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';

import AnnouncementBar from './components/layout/AnnouncementBar';
import Header from './components/layout/Header';
import MobileMenu from './components/layout/MobileMenu';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import WishlistDrawer from './components/cart/WishlistDrawer';
import SearchModal from './components/common/SearchModal';
import Chatbot from './components/chatbot/Chatbot';
import WhatsAppButton from './components/common/WhatsAppButton';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import GiftSetsPage from './pages/GiftSetsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AboutPage from './pages/AboutPage';
import CraftsmanshipPage from './pages/CraftsmanshipPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';
import ShippingReturnsPage from './pages/ShippingReturnsPage';
import PolicyPage from './pages/PolicyPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1E1B18]">
      <ScrollToTop />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#1E1B18',
            color: '#FAF8F4',
            border: '1px solid #3E3730',
            borderRadius: '0px',
            fontSize: '13px',
          },
        }}
      />

      <AnnouncementBar />
      <Header />
      <MobileMenu />
      <SearchModal />
      <CartDrawer />
      <WishlistDrawer />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage mode="all" />} />
          <Route path="/best-sellers" element={<ShopPage mode="best-sellers" />} />
          <Route path="/new-arrivals" element={<ShopPage mode="new-arrivals" />} />
          <Route path="/collections/:slug" element={<ShopPage mode="category" />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/gift-sets" element={<GiftSetsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
          <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
          <Route path="/terms" element={<PolicyPage type="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
      <Chatbot />
    </div>
  );
}
