import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../services/authContext';

import { LandingAndLoginPage } from '../features/auth/LandingAndLoginPage';
import { RegisterPage } from '../features/auth/RegisterPage';
import { ForgotPasswordPage } from '../features/auth/ForgotPasswordPage';
import { FindDonorsPage } from '../features/recipient/FindDonorsPage';
import { MyBloodRequestsPage } from '../features/recipient/MyBloodRequestsPage';
import { DonorDashboard } from '../features/donor/DonorDashboard';
import { DonorProfileSetup } from '../features/donor/DonorProfileSetup';
import { DonorRequestsPage } from '../features/donor/DonorRequestsPage';
import { DonorHistoryPage } from '../features/donor/DonorHistoryPage';
import { AdminDashboardPage } from '../features/admin/AdminDashboardPage';
import { AdminUsersPage } from '../features/admin/AdminUsersPage';
import { AdminReportsPage } from '../features/admin/AdminReportsPage';
import { AdminRequestsPage } from '../features/admin/AdminRequestsPage';
import { AdminSettingsPage } from '../features/admin/AdminSettingsPage';
import { NotificationsPage } from '../features/notifications/NotificationsPage';
import { ProfilePage } from '../features/recipient/ProfilePage';
import { HelpPage } from '../features/help/HelpPage';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingAndLoginPage />} />
      <Route path="/login" element={<LandingAndLoginPage />} />
      <Route path="/admin/login" element={<LandingAndLoginPage adminOnly />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/help" element={<HelpPage />} />

      {/* Recipient routes */}
      <Route
        path="/recipient"
        element={
          <ProtectedRoute allowedRoles={['recipient', 'admin']}>
            <FindDonorsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/find-donors"
        element={
          <ProtectedRoute allowedRoles={['recipient', 'admin']}>
            <FindDonorsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-requests"
        element={
          <ProtectedRoute allowedRoles={['recipient', 'admin']}>
            <MyBloodRequestsPage />
          </ProtectedRoute>
        }
      />

      {/* Donor routes */}
      <Route
        path="/donor"
        element={
          <ProtectedRoute allowedRoles={['donor', 'admin']}>
            <DonorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor/setup"
        element={
          <ProtectedRoute allowedRoles={['donor', 'admin']}>
            <DonorProfileSetup />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor/requests"
        element={
          <ProtectedRoute allowedRoles={['donor', 'admin']}>
            <DonorRequestsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor/history"
        element={
          <ProtectedRoute allowedRoles={['donor', 'admin']}>
            <DonorHistoryPage />
          </ProtectedRoute>
        }
      />

      {/* Shared authenticated routes */}
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Administrator routes (FR-90: hidden from non-admins) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminUsersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminReportsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminRequestsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminSettingsPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
