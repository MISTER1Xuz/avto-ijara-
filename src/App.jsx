import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CarProvider } from './context/CarContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { ToastProvider } from './components/Toast.jsx';
import Snowfall from './components/Snowfall.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { AdminRoute, ProtectedRoute } from './components/ProtectedRoute.jsx';
import AdminLayout from './components/AdminLayout.jsx';

import Home from './pages/Home.jsx';
import AuthPage from './pages/AuthPage.jsx';
import AddCar from './pages/AddCar.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';

import Dashboard from './pages/admin/Dashboard.jsx';
import Cars from './pages/admin/Cars.jsx';
import Requests from './pages/admin/Requests.jsx';
import AdminAddCar from './pages/admin/AdminAddCar.jsx';

function AppRoutes() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <Snowfall />
      {!isAdminRoute && <CartDrawer />}

      <Routes>
        {/* Client Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/add" element={<AddCar />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Protected Admin Routes (Completely separate from Client UI) */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="cars" element={<Cars />} />
          <Route path="requests" element={<Requests />} />
          <Route path="add-car" element={<AdminAddCar />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CarProvider>
            <CartProvider>
              <AppRoutes />
            </CartProvider>
          </CarProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
