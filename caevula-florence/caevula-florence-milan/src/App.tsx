import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/src/components/Footer';
import { Header } from '@/src/components/Header';
import { MobileTabBar } from '@/src/components/MobileTabBar';
import { Toast } from '@/src/components/Toast';
import { StoreProvider } from '@/src/context/StoreContext';
import { AccountPage } from '@/src/pages/AccountPage';
import { BrandStoryPage } from '@/src/pages/BrandStoryPage';
import { CartPage } from '@/src/pages/CartPage';
import { CategoryPage } from '@/src/pages/CategoryPage';
import { CheckoutPage } from '@/src/pages/CheckoutPage';
import { CollectionsPage } from '@/src/pages/CollectionsPage';
import { EditorialPage } from '@/src/pages/EditorialPage';
import { HomePage } from '@/src/pages/HomePage';
import { LoginPage } from '@/src/pages/LoginPage';
import { NewArrivalsPage } from '@/src/pages/NewArrivalsPage';
import { OrderHistoryPage } from '@/src/pages/OrderHistoryPage';
import { OrderTrackingPage } from '@/src/pages/OrderTrackingPage';
import { ProductDetailPage } from '@/src/pages/ProductDetailPage';
import { SavedAddressesPage } from '@/src/pages/SavedAddressesPage';
import { SearchPage } from '@/src/pages/SearchPage';
import { SizeGuidePage } from '@/src/pages/SizeGuidePage';
import { WishlistPage } from '@/src/pages/WishlistPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#202020]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/new-arrivals" element={<NewArrivalsPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/size-guide" element={<SizeGuidePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/bag" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/account/orders" element={<OrderHistoryPage />} />
              <Route path="/account/tracking" element={<OrderTrackingPage />} />
              <Route path="/account/tracking/:orderNumber" element={<OrderTrackingPage />} />
              <Route path="/account/addresses" element={<SavedAddressesPage />} />
              <Route path="/brand-story" element={<BrandStoryPage />} />
              <Route path="/editorial" element={<EditorialPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <MobileTabBar />
          <Toast />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}
