import React, { useState } from 'react';
import { useAuth } from '../../services/authContext';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog';

export const ProfilePage = () => {
  const { user, setUser, logout } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Deactivation state
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false);
  const [deactivatePassword, setDeactivatePassword] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const res = await apiRequest('/users/me', {
        method: 'PUT',
        body: JSON.stringify({ name, email, phone })
      });
      setUser(res.data);
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.message || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmNewPassword) {
      setError('New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword })
      });
      setMessage('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err) {
      setError(err.message || 'Error changing password');
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = async () => {
    if (!deactivatePassword) {
      alert('Password is required to deactivate your account.');
      return;
    }

    try {
      await apiRequest('/users/me', {
        method: 'DELETE',
        body: JSON.stringify({ password: deactivatePassword })
      });
      alert('Account deactivated. Thank you for using Aasra.');
      logout();
    } catch (err) {
      alert(err.message || 'Error deactivating account');
    }
  };

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <h1 className="main-heading" style={{ marginBottom: 'var(--space-8)' }}>
          Account & Profile
        </h1>
        <p className="supporting-text" style={{ marginBottom: 'var(--space-20)' }}>
          Manage your account credentials and personal information.
        </p>

        {error && (
          <div style={{ backgroundColor: 'var(--color-crimson-tint)', color: 'var(--color-deep-crimson)', padding: '10px 14px', borderRadius: 'var(--radius-input)', fontSize: '13px', marginBottom: 'var(--space-16)' }}>
            {error}
          </div>
        )}

        {message && (
          <div style={{ backgroundColor: 'var(--color-green-tint)', color: 'var(--color-forest-green)', padding: '10px 14px', borderRadius: 'var(--radius-input)', fontSize: '13px', marginBottom: 'var(--space-16)' }}>
            {message}
          </div>
        )}

        {/* Profile Info Form (Screen 19) */}
        <div className="aasra-card" style={{ marginBottom: 'var(--space-24)' }}>
          <h2 className="section-heading" style={{ marginBottom: 'var(--space-16)' }}>Personal Information</h2>
          <form onSubmit={handleUpdateProfile}>
            <InputField
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              helperText="Your email and phone number are never shown publicly (FR-72)."
            />
            <Button type="submit" variant="primary" disabled={loading}>
              Save Profile Changes
            </Button>
          </form>
        </div>

        {/* Change Password Form (Screen 20) */}
        <div className="aasra-card" style={{ marginBottom: 'var(--space-24)' }}>
          <h2 className="section-heading" style={{ marginBottom: 'var(--space-16)' }}>Change Password</h2>
          <form onSubmit={handleChangePassword}>
            <InputField
              label="Current password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
            <InputField
              label="New password"
              type="password"
              placeholder="At least 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <InputField
              label="Confirm new password"
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              required
            />
            <Button type="submit" variant="secondary" disabled={loading}>
              Update Password
            </Button>
          </form>
        </div>

        {/* Deactivate Account (Screen 20) */}
        <div className="aasra-card" style={{ border: '1px solid var(--color-deep-crimson)' }}>
          <h2 className="section-heading" style={{ color: 'var(--color-deep-crimson)', marginBottom: '8px' }}>
            Deactivate Account
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--color-muted-grey)', marginBottom: 'var(--space-16)' }}>
            Deactivating your account will hide your donor profile from searches and cancel any open blood requests (FR-85).
          </p>
          <Button
            variant="danger"
            onClick={() => setIsDeactivateOpen(true)}
          >
            Deactivate My Account
          </Button>
        </div>
      </div>

      {/* Deactivation Modal */}
      {isDeactivateOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(41, 41, 41, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 'var(--space-16)'
          }}
        >
          <div className="aasra-card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Confirm Deactivation</h3>
            <p style={{ fontSize: '13px', color: 'var(--color-muted-grey)', marginBottom: 'var(--space-16)' }}>
              Enter your password to confirm deactivating your Aasra account.
            </p>
            <InputField
              type="password"
              placeholder="Enter your password"
              value={deactivatePassword}
              onChange={(e) => setDeactivatePassword(e.target.value)}
              required
            />
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <Button variant="neutral" onClick={() => setIsDeactivateOpen(false)} style={{ flex: 1 }}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDeactivate} style={{ flex: 1 }}>
                Deactivate
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
