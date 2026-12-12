import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';
import { apiRequest } from '../../services/api';

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: request code, 2: enter code & new password
  const [identifier, setIdentifier] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRequestCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await apiRequest('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ identifier })
      });
      setMessage(res.message);
      setStep(2);
    } catch (err) {
      setError(err.message || 'Error sending reset code');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await apiRequest('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ identifier, code, newPassword })
      });
      alert('Password has been successfully reset! You can now log in.');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Error resetting password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 'var(--space-24)' }}>
      <div className="aasra-card" style={{ maxWidth: '420px', width: '100%' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: 'var(--space-8)' }}>
          Reset your password
        </h2>
        <p style={{ color: 'var(--color-muted-grey)', fontSize: '13px', marginBottom: 'var(--space-20)' }}>
          {step === 1
            ? 'Enter the email or phone number linked to your account. We will send you a reset code.'
            : 'Enter the 6-digit reset code and your new password.'}
        </p>

        {error && (
          <div
            style={{
              backgroundColor: 'var(--color-crimson-tint)',
              color: 'var(--color-deep-crimson)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-input)',
              fontSize: '13px',
              marginBottom: 'var(--space-16)'
            }}
          >
            {error}
          </div>
        )}

        {message && (
          <div
            style={{
              backgroundColor: 'var(--color-green-tint)',
              color: 'var(--color-forest-green)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-input)',
              fontSize: '13px',
              marginBottom: 'var(--space-16)'
            }}
          >
            {message}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleRequestCode}>
            <InputField
              label="Email or phone"
              placeholder="name@example.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />

            <div
              className="disclaimer-banner"
              style={{ marginBottom: 'var(--space-20)' }}
            >
              For your safety, we will never ask for your password by message or call.
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? 'Sending Code...' : 'Send Reset Code'}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword}>
            <InputField
              label="Reset Code"
              placeholder="e.g. 123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
            />

            <InputField
              label="New Password"
              type="password"
              placeholder="At least 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />

            <InputField
              label="Confirm New Password"
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </Button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: 'var(--space-20)' }}>
          <Link to="/login" style={{ fontSize: '13px', color: 'var(--color-deep-crimson)', fontWeight: 600 }}>
            Back to Log In
          </Link>
        </div>
      </div>
    </div>
  );
};
