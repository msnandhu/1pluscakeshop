import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import CustomCake from './pages/CustomCake';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './App.css';

// Admin Imports
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/pages/Dashboard';
import ProductManagement from './components/admin/pages/ProductManagement';
import OrderManagement from './components/admin/pages/OrderManagement';
import ContentManagement from './components/admin/pages/ContentManagement';
import Settings from './components/admin/pages/Settings';
import OffersManagement from './components/admin/pages/OffersManagement';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
};

// Admin Protected Route
const ProtectedAdminRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Check if user has admin role
  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Admin Layout Wrapper to separate it from Main Site Navbar/Footer
const MainSiteLayout = ({ children }) => (
  <div className="app">
    <Navbar />
    <main className="main-content">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Router>
      <DataProvider>
        <AuthProvider>
          <CartProvider>
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedAdminRoute>
                  <AdminLayout />
                </ProtectedAdminRoute>
              }>
                <Route index element={<Dashboard />} />
                <Route path="products" element={<ProductManagement />} />
                <Route path="orders" element={<OrderManagement />} />
                <Route path="content" element={<ContentManagement />} />
                <Route path="settings" element={<Settings />} />
                <Route path="offers" element={<OffersManagement />} />
              </Route>

              {/* Public Routes */}
              <Route path="/*" element={
                <MainSiteLayout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/custom-cake" element={<CustomCake />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route
                      path="/checkout"
                      element={
                        <ProtectedRoute>
                          <Checkout />
                        </ProtectedRoute>
                      }
                    />
                  </Routes>
                </MainSiteLayout>
              } />
            </Routes>
          </CartProvider>
        </AuthProvider>
      </DataProvider>
    </Router>
  );
}

export default App;
