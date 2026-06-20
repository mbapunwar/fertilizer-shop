import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import ShippingPage from './pages/ShippingPage';
import PaymentPage from './pages/PaymentPage';
import PlaceOrderPage from './pages/PlaceOrderPage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';
import SupportPage from './pages/SupportPage';
import AboutPage from './pages/AboutPage';
import PresentationPage from './pages/PresentationPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import ProductListPage from './pages/admin/ProductListPage';
import ProductEditPage from './pages/admin/ProductEditPage';
import CreateManualOrderPage from './pages/admin/CreateManualOrderPage';
import UserListPage from './pages/admin/UserListPage';
import UserEditPage from './pages/admin/UserEditPage';
import OrderListPage from './pages/admin/OrderListPage';
import CategoryListPage from './pages/admin/CategoryListPage';
import AdminTicketsPage from './pages/admin/AdminTicketsPage';
import AIStockManagementPage from './pages/admin/AIStockManagementPage';

function App() {
  return (
    <>
      <ToastContainer position="bottom-right" />
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="search/:keyword" element={<HomePage />} />
          <Route path="search/:keyword/page/:pageNumber" element={<HomePage />} />
          <Route path="page/:pageNumber" element={<HomePage />} />
          <Route path="product/:id" element={<ProductDetailsPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="shipping" element={<ShippingPage />} />
          <Route path="payment" element={<PaymentPage />} />
          <Route path="placeorder" element={<PlaceOrderPage />} />
          <Route path="order/:id" element={<OrderDetailsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="support" element={<SupportPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="admin-login" element={<AdminLoginPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="ai-stocks" element={<AIStockManagementPage />} />
          <Route path="pos" element={<CreateManualOrderPage />} />
          <Route path="product/:id/edit" element={<ProductEditPage />} />
          <Route path="users" element={<UserListPage />} />
          <Route path="user/:id/edit" element={<UserEditPage />} />
          <Route path="orders" element={<OrderListPage />} />
          <Route path="categories" element={<CategoryListPage />} />
          <Route path="tickets" element={<AdminTicketsPage />} />
        </Route>
        <Route path="/presentation" element={<PresentationPage />} />
      </Routes>
    </>
  );
}

export default App;
