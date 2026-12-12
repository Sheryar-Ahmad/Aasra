import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../services/authContext';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';

export const LandingAndLoginPage = ({ adminOnly = false }) => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to respective dashboard
  React.useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'donor') navigate('/donor');
      else navigate('/recipient');
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const loggedUser = await login(identifier, password, adminOnly);
      if (loggedUser.role === 'admin') navigate('/admin');
      else if (loggedUser.role === 'donor') navigate('/donor');
      else navigate('/recipient');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center' }}>
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: 'var(--space-32)',
          alignItems: 'center',
          padding: 'var(--space-32) var(--space-24)'
        }}
      >
        {/* Left Column: Value Proposition (Web 1 mockup) */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '16px',
              backgroundColor: 'var(--color-crimson-tint)',
              color: 'var(--color-deep-crimson)',
              fontSize: '13px',
              fontWeight: 600,
              marginBottom: 'var(--space-16)'
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-deep-crimson)' }} />
            Voluntary and free
          </div>

          <h1
            style={{
              fontSize: '38px',
              fontWeight: 800,
              lineHeight: 1.15,
              color: 'var(--color-charcoal)',
              marginBottom: 'var(--space-16)'
            }}
          >
            A Little Help Can<br />Save a Life.
          </h1>

          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-muted-grey)',
              lineHeight: 1.6,
              maxWidth: '480px',
              marginBottom: 'var(--space-24)'
            }}
          >
            Aasra connects voluntary blood donors with people who need blood. Search by blood group and city, send a request, and track the response.
          </p>

          <div style={{ display: 'flex', gap: 'var(--space-16)', flexWrap: 'wrap', marginBottom: 'var(--space-24)' }}>
            <Button
              variant="primary"
              onClick={() => navigate('/register?role=donor')}
            >
              I Want to Donate Blood
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/register?role=recipient')}
            >
              I Need Blood
            </Button>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
            Aasra is not a medical provider. Donation is free; never pay for blood.
          </p>
        </div>

        {/* Right Column: Login Card (Web 1 mockup) */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            className="aasra-card"
            style={{
              width: '100%',
              maxWidth: '420px',
              boxShadow: '0 4px 16px var(--color-card-shadow)'
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: 'var(--color-charcoal)',
                marginBottom: 'var(--space-16)'
              }}
            >
            {adminOnly ? 'Administrator sign in' : 'Log in to your account'}
            </h2>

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

            <form onSubmit={handleLogin}>
              <InputField
                label="Email or phone"
                type="text"
                placeholder="name@example.com"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />

              <InputField
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div style={{ textAlign: 'right', marginBottom: 'var(--space-16)' }}>
                <Link
                  to="/forgot-password"
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-deep-crimson)',
                    fontWeight: 500
                  }}
                >
                  Forgot Password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Log In'}
              </Button>
            </form>

            <div
              style={{
                marginTop: 'var(--space-24)',
                paddingTop: 'var(--space-16)',
                borderTop: '1px solid var(--color-soft-stone)',
                textAlign: 'center',
                fontSize: '14px',
                color: 'var(--color-muted-grey)'
              }}
            >
              New to Aasra?{' '}
              <Link
                to="/register"
                style={{
                  color: 'var(--color-deep-crimson)',
                  fontWeight: 600
                }}
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
