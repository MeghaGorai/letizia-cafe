import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CafeProvider } from './context/CafeContext';
import ToastContainer from './components/ToastContainer';
import CustomerLayout from './components/CustomerLayout';
import AdminLayout from './components/AdminLayout';

import HomePage from './pages/customer/HomePage';
import MenuPage from './pages/customer/MenuPage';
import ReservePage from './pages/customer/ReservePage';
import TrackPage from './pages/customer/TrackPage';

import AdminOverview from './pages/admin/AdminOverview';
import AdminOrders from './pages/admin/AdminOrders';
import AdminMenu from './pages/admin/AdminMenu';
import AdminReservations from './pages/admin/AdminReservations';
import AdminStaff from './pages/admin/AdminStaff';

export default function App() {
  return (
    <CafeProvider>
      <BrowserRouter>
        <Routes>
          {/* Customer Storefront */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reserve" element={<ReservePage />} />
            <Route path="/track" element={<TrackPage />} />
          </Route>

          {/* Staff & Admin Portal */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="menu" element={<AdminMenu />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="staff" element={<AdminStaff />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </CafeProvider>
  );
}
