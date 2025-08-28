import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AccountPage } from './pages/AccountPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { AdminPage } from './pages/AdminPage';
import { AdminOrderDetailPage } from './pages/AdminOrderDetailPage';
import { SearchPage } from './pages/SearchPage';
import { AllProductsPage } from './pages/AllProductsPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { CartSidebar } from './components/CartSidebar';
import { useToast } from './context/ToastContext';
import { ToastContainer } from './components/Toast';
import { useAuth } from './context/AuthContext';
import { usePageMetadata } from './hooks/usePageMetadata'; // Import the new hook

export default function App() {
  const [view, setView] = useState({ page: 'home', data: null });
  const { toasts } = useToast();
  const { isAdmin, loading } = useAuth();

  // Use the new hook to automatically update metadata when the view changes
  usePageMetadata(view);

  const navigate = (page, data = null) => {
    const homeSections = ['top-products', 'all-products', 'story', 'contact'];
    if (page === 'all-products') {
        setView({ page: 'all-products', data: null });
        window.scrollTo(0, 0);
        return;
    }
    if (homeSections.includes(page)) {
      if (view.page !== 'home') {
          setView({ page: 'home', data: null });
          setTimeout(() => {
            const element = document.getElementById(page);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }, 100);
      } else {
          const element = document.getElementById(page);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      setView({ page, data });
      window.scrollTo(0, 0);
    }
  };

  const renderPage = () => {
    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading ASTRAAN...</div>;
    }
    
    if ((view.page === 'admin' || view.page === 'adminOrderDetail') && !isAdmin) {
        return <HomePage navigate={navigate} />;
    }

    switch (view.page) {
      case 'productDetail': return <ProductDetailPage product={view.data} navigate={navigate} />;
      case 'login': return <LoginPage navigate={navigate} />;
      case 'register': return <RegisterPage navigate={navigate} />;
      case 'forgotPassword': return <ForgotPasswordPage navigate={navigate} />;
      case 'account': return <AccountPage navigate={navigate} />;
      case 'checkout': return <CheckoutPage navigate={navigate} />;
      case 'orderConfirmation': return <OrderConfirmationPage orderDetails={view.data} navigate={navigate} />;
      case 'orderDetail': return <OrderDetailPage order={view.data} navigate={navigate} />;
      case 'admin': return <AdminPage navigate={navigate} />;
      case 'adminOrderDetail': return <AdminOrderDetailPage order={view.data} navigate={navigate} />;
      case 'search': return <SearchPage searchQuery={view.data} navigate={navigate} />;
      case 'all-products': return <AllProductsPage navigate={navigate} />;
      case 'privacy': return <PrivacyPolicyPage navigate={navigate} />;
      case 'terms': return <TermsPage navigate={navigate} />;
      case 'home':
      default: return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="bg-brand-deep-black text-gray-200 font-sans">
      <Header navigate={navigate} />
      <CartSidebar navigate={navigate} />
      <main>{renderPage()}</main>
      {!['admin', 'login', 'register', 'forgotPassword', 'checkout', 'orderConfirmation', 'adminOrderDetail'].includes(view.page) && <Footer navigate={navigate} />}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
