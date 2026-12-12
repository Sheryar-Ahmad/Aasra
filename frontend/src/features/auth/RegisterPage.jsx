import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../services/authContext';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [role, setRole] = useState(searchParams.get('role') === 'donor' ? 'donor' : 'recipient');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!termsAccepted) {
      setError('You must accept the Terms & Conditions and Privacy Policy');
      return;
    }

    setLoading(true);

    const isEmail = identifier.includes('@');
    const payload = {
      name,
      email: isEmail ? identifier : undefined,
      phone: !isEmail ? identifier : undefined,
      password,
      role,
      termsAccepted
    };

    try {
      const user = await register(payload);
      if (user.role === 'donor') {
        navigate('/donor/setup');
      } else {
        navigate('/recipient');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: 'var(--space-32) var(--space-16)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="aasra-card" style={{ maxWidth: '440px', width: '100%' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: 'var(--space-8)' }}>
          Create your account
        </h2>
        <p style={{ color: 'var(--color-muted-grey)', fontSize: '13px', marginBottom: 'var(--space-24)' }}>
          Join Aasra to support or find voluntary blood donors in your community.
        </p>

        {/* Role Selector Tabs (Screen 3) */}
        <div
          style={{
            display: 'flex',
            backgroundColor: 'var(--color-stone-tint)',
            borderRadius: 'var(--radius-button)',
            padding: '4px',
            marginBottom: 'var(--space-24)'
          }}
        >
          <button
            type="button"
            onClick={() => setRole('donor')}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: role === 'donor' ? 'var(--color-white)' : 'transparent',
              color: role === 'donor' ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              boxShadow: role === 'donor' ? '0 1px 3px var(--color-card-shadow)' : 'none'
            }}
          >
            I Want to Donate
          </button>
          <button
            type="button"
            onClick={() => setRole('recipient')}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: role === 'recipient' ? 'var(--color-white)' : 'transparent',
              color: role === 'recipient' ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              boxShadow: role === 'recipient' ? '0 1px 3px var(--color-card-shadow)' : 'none'
            }}
          >
            I Need Blood
          </button>
        </div>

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

        <form onSubmit={handleRegister}>
          <InputField
            label="Full name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <InputField
            label="Email or phone"
            placeholder="name@example.com or 03XX XXXXXXX"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />

          <InputField
            label="Password"
            type="password"
            placeholder="At least 8 characters (letters & numbers)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <InputField
            label="Confirm password"
            type="password"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', margin: 'var(--space-16) 0' }}>
            <input
              type="checkbox"
              id="terms"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              style={{ marginTop: '3px', accentColor: 'var(--color-deep-crimson)' }}
            />
            <label htmlFor="terms" style={{ fontSize: '12px', color: 'var(--color-muted-grey)', lineHeight: 1.4 }}>
              I agree to the Terms & Conditions and understand that blood donation through Aasra is always voluntary and free of charge.
            </label>
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-16)', fontSize: '13px', color: 'var(--color-muted-grey)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-deep-crimson)', fontWeight: 600 }}>
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};
