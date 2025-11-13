import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Layout from './components/layout/Layout';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import CustomersList from './pages/customers/CustomersList';
import CustomerDetails from './pages/customers/CustomerDetails';
import RestaurantsList from './pages/restaurants/RestaurantsList';
import RestaurantDetails from './pages/restaurants/RestaurantDetails';
import DeliveryPartnersList from './pages/delivery-partners/DeliveryPartnersList';
import DeliveryPartnerDetails from './pages/delivery-partners/DeliveryPartnerDetails';
import AttendanceLog from './pages/delivery-partners/AttendanceLog';
import OrdersList from './pages/orders/OrdersList';
import OrderDetails from './pages/orders/OrderDetails';
import EventApprovalList from './pages/bookings/EventApprovalList';
import EventApprovalDetails from './pages/bookings/EventApprovalDetails';
import BookingsList from './pages/bookings/BookingsList';
import BookingDetails from './pages/bookings/BookingDetails';
import OffersList from './pages/offers/OffersList';
import OfferDetails from './pages/offers/OfferDetails';
import OfferConfiguration from './pages/offers/OfferConfiguration';
import ExistingOffers from './pages/offers/ExistingOffers';
import OfferEdit from './pages/offers/OfferEdit';
import AdminOfferDetails from './pages/offers/AdminOfferDetails';
import AnalyticsDashboard from './pages/analytics/AnalyticsDashboard';
import Settings from './pages/settings/Settings';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.clear();
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
          }
        />

        {isAuthenticated ? (
          <Route element={<Layout onLogout={handleLogout} />}>
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/customers" element={<CustomersList />} />
            <Route path="/customers/:id" element={<CustomerDetails />} />

            <Route path="/restaurants" element={<RestaurantsList />} />
            <Route path="/restaurants/:id" element={<RestaurantDetails />} />

            <Route path="/delivery-partners" element={<DeliveryPartnersList />} />
            <Route path="/delivery-partners/:id" element={<DeliveryPartnerDetails />} />
            <Route path="/delivery-partners/:partnerId/attendance" element={<AttendanceLog />} />

            <Route path="/orders" element={<OrdersList />} />
            <Route path="/orders/:orderId" element={<OrderDetails />} />

            {/* ✅ Event Approval Routes */}
            <Route path="/bookings/approval" element={<EventApprovalList />} />
            <Route path="/events/approval/:id" element={<EventApprovalDetails />} />

            {/* ✅ Booking Management Routes */}
            <Route path="/bookings" element={<BookingsList />} />
            <Route path="/bookings/:id" element={<BookingDetails />} />


            <Route path="/offers" element={<OffersList />} />
            <Route path="/offers/create" element={<OfferConfiguration />} />
            <Route path="/offers/existing" element={<ExistingOffers />} />
            <Route path="/offers/:id" element={<OfferDetails />} />
            <Route path="/offers/edit/:id" element={<OfferEdit />} />
            <Route path="/offers/admin/:id" element={<AdminOfferDetails />} />

            <Route path="/analytics" element={<AnalyticsDashboard />} />
            <Route path="/settings" element={<Settings />} />

            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Route>
        ) : (
          <>
            <Route path="*" element={<Navigate to="/login" />} />
            <Route path="/register" element={<Register />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
