import React, { useState } from 'react';
import { AdminSidebar } from '../../components/navigation/AdminSidebar';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';
import { useAuth } from '../../services/authContext';
import { apiRequest } from '../../services/api';

export const AdminSettingsPage = () => {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const changePassword = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    if (newPassword !== confirmPassword) { setError('The new passwords do not match.'); return; }
    setSaving(true);
    try {
      await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword })
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setMessage('Password updated successfully.');
    } catch (err) {
      setError(err.message || 'Unable to update password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-warm-ivory)' }}>
      <AdminSidebar />
      <main style={{ flex: 1, padding: 'var(--space-32)' }}>
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <h1 className="main-heading">Settings</h1>
          <p className="supporting-text">Manage your administrator account security.</p>
        </div>
        <section className="aasra-card" style={{ maxWidth: 640, marginBottom: 'var(--space-20)' }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>Administrator account</h2>
          <div style={{ fontSize: 14, lineHeight: 1.8 }}>
            <div><strong>Name:</strong> {user?.name || '—'}</div>
            <div><strong>Email:</strong> {user?.email || '—'}</div>
            <div><strong>Role:</strong> Administrator</div>
          </div>
        </section>
        <section className="aasra-card" style={{ maxWidth: 640 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Change password</h2>
          <p className="supporting-text" style={{ marginBottom: 16 }}>Confirm your current password to set a new one.</p>
          {message && <p role="status" style={{ color: 'var(--color-forest-green)', fontSize: 13 }}>{message}</p>}
          {error && <p role="alert" style={{ color: 'var(--color-deep-crimson)', fontSize: 13 }}>{error}</p>}
          <form onSubmit={changePassword}>
            <InputField label="Current password" type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required />
            <InputField label="New password" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required />
            <InputField label="Confirm new password" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
            <Button type="submit" disabled={saving}>{saving ? 'Updating…' : 'Update password'}</Button>
          </form>
        </section>
      </main>
    </div>
  );
};
