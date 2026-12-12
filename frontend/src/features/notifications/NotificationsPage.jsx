import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { Bell, Check } from 'lucide-react';

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = () => {
    setLoading(true);
    apiRequest('/notifications')
      .then((res) => setNotifications(res.data || []))
      .catch(() => setNotifications([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAllRead = async () => {
    try {
      await apiRequest('/notifications/read-all', { method: 'PATCH' });
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (e) {
      alert('Error marking all as read');
    }
  };

  const markSingleRead = async (id) => {
    try {
      await apiRequest(`/notifications/${id}/read`, { method: 'PATCH' });
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    } catch (e) {}
  };

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '680px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-20)' }}>
          <div>
            <h1 className="main-heading">Notifications</h1>
            <p className="supporting-text">Status updates on blood requests and donations</p>
          </div>
          <Button variant="text" onClick={markAllRead}>
            Mark all read
          </Button>
        </div>

        {loading ? (
          <LoadingSkeleton count={4} height={70} />
        ) : notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications"
            description="You are completely caught up."
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {notifications.map((n) => (
              <div
                key={n.id}
                className="aasra-card"
                onClick={() => markSingleRead(n.id)}
                style={{
                  padding: '14px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: n.isRead ? 'var(--color-white)' : 'var(--color-crimson-tint)',
                  cursor: 'pointer',
                  border: '1px solid var(--color-soft-stone)'
                }}
              >
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  {!n.isRead && (
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-deep-crimson)',
                        marginTop: '6px'
                      }}
                    />
                  )}
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-charcoal)' }}>
                      {n.title}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)', marginTop: '2px' }}>
                      {n.message}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-muted-grey)', marginTop: '4px' }}>
                      {new Date(n.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
