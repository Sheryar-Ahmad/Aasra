import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Bell, LogOut, User } from 'lucide-react';
import { useAuth } from '../../services/authContext';
import { apiRequest } from '../../services/api';

export const TopNavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      apiRequest('/notifications/unread-count')
        .then((res) => {
          if (res.data) setUnreadCount(res.data.unreadCount || 0);
        })
        .catch(() => {});
    }
  }, [user, location.pathname]);

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header
      style={{
        backgroundColor: 'var(--color-white)',
        borderBottom: '1px solid var(--color-soft-stone)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}
    >
      <div
        className="container"
        style={{
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-deep-crimson)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
          </div>
          <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
            Aasra
          </span>
          <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-deep-crimson)' }}>
            آسرا
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {!user ? (
            <>
              <Link to="/help" style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>
                How it works
              </Link>
              <Link to="/help" style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>
                Safety
              </Link>
              <Link to="/help" style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>
                Help
              </Link>
            </>
          ) : user.role === 'recipient' ? (
            <>
              <Link
                to="/recipient"
                style={{
                  fontWeight: 500,
                  color: isActive('/recipient') ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)'
                }}
              >
                Home
              </Link>
              <Link
                to="/find-donors"
                style={{
                  fontWeight: 500,
                  color: isActive('/find-donors') ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)'
                }}
              >
                Find Donors
              </Link>
              <Link
                to="/my-requests"
                style={{
                  fontWeight: 500,
                  color: isActive('/my-requests') ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)'
                }}
              >
                My Requests
              </Link>
            </>
          ) : user.role === 'donor' ? (
            <>
              <Link
                to="/donor"
                style={{
                  fontWeight: 500,
                  color: isActive('/donor') ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)'
                }}
              >
                Home
              </Link>
              <Link
                to="/donor/requests"
                style={{
                  fontWeight: 500,
                  color: isActive('/donor/requests') ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)'
                }}
              >
                Requests
              </Link>
              <Link
                to="/donor/history"
                style={{
                  fontWeight: 500,
                  color: isActive('/donor/history') ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)'
                }}
              >
                History
              </Link>
            </>
          ) : (
            <Link
              to="/admin"
              style={{
                fontWeight: 500,
                color: 'var(--color-deep-crimson)'
              }}
            >
              Admin Portal
            </Link>
          )}
        </nav>

        {/* Right Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {!user ? (
            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '38px',
                padding: '0 18px',
                borderRadius: 'var(--radius-button)',
                border: '1.5px solid var(--color-deep-crimson)',
                color: 'var(--color-deep-crimson)',
                fontWeight: 600,
                fontSize: '14px'
              }}
            >
              Log In
            </Link>
          ) : (
            <>
              {/* Notifications */}
              <Link
                to="/notifications"
                title="Notifications"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--color-charcoal)',
                  padding: '6px'
                }}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '2px',
                      right: '2px',
                      backgroundColor: 'var(--color-deep-crimson)',
                      color: 'white',
                      fontSize: '10px',
                      fontWeight: 700,
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </Link>

              {/* Profile Avatar */}
              <Link
                to="/profile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-crimson-tint)',
                  color: 'var(--color-deep-crimson)',
                  fontWeight: 700,
                  fontSize: '14px'
                }}
                title={user.name}
              >
                {getInitials(user.name)}
              </Link>

              {/* Logout Button */}
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                title="Log out"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-muted-grey)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <LogOut size={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
