import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../services/authContext';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { StatusChip } from '../../components/common/StatusChip';

export const DonorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [available, setAvailable] = useState(true);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiRequest('/donors/me').catch(() => null),
      apiRequest('/requests/my?box=incoming&limit=3').catch(() => null),
      apiRequest('/donors/me/history?limit=3').catch(() => null)
    ]).then(([profileRes, requestsRes, historyRes]) => {
      if (profileRes && profileRes.data) {
        setProfile(profileRes.data);
        setAvailable(profileRes.data.available);
      }
      if (requestsRes && requestsRes.data) setIncomingRequests(requestsRes.data);
      if (historyRes && historyRes.data) setHistory(historyRes.data);
      setLoading(false);
    });
  }, []);

  const toggleAvailability = async () => {
    const nextState = !available;
    setAvailable(nextState);
    try {
      await apiRequest('/donors/me/availability', {
        method: 'PATCH',
        body: JSON.stringify({ available: nextState })
      });
    } catch (err) {
      setAvailable(!nextState);
      alert('Failed to update availability');
    }
  };

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        {/* Greeting (Screen 6) */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <p className="supporting-text" style={{ fontSize: '14px' }}>Good morning,</p>
          <h1 className="main-heading">{user?.name}</h1>
        </div>

        {/* Blood Group Summary Card (Screen 6) */}
        <div
          className="aasra-card"
          style={{
            marginBottom: 'var(--space-16)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-muted-grey)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Your Blood Group
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
              <BloodGroupBadge bloodGroup={profile?.bloodGroup || 'O+'} size="large" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>Donor Profile</div>
                <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                  {profile ? `${profile.city} · ${profile.area}` : 'Set up your profile'}
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={() => navigate('/donor/setup')}
            style={{ height: '36px', fontSize: '13px' }}
          >
            {profile ? 'Edit Profile' : 'Set Up'}
          </Button>
        </div>

        {/* Availability Switch (Screen 6 & Section 6.7) */}
        <div
          className="aasra-card"
          style={{
            marginBottom: 'var(--space-24)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <div style={{ fontWeight: 600, fontSize: '15px' }}>Availability</div>
            <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
              {available ? 'You are visible to recipients' : 'You are currently hidden from search'}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleAvailability}
            style={{
              width: '54px',
              height: '30px',
              borderRadius: '15px',
              backgroundColor: available ? 'var(--color-forest-green)' : 'var(--color-soft-stone)',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              transition: 'background-color 200ms ease'
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '3px',
                left: available ? '26px' : '4px',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: 'white',
                transition: 'left 200ms ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
              }}
            />
          </button>
        </div>

        {/* Incoming Requests Preview (Screen 6) */}
        <div style={{ marginBottom: 'var(--space-24)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-12)' }}>
            <h2 className="section-heading">Incoming Requests</h2>
            <Button variant="text" onClick={() => navigate('/donor/requests')}>
              See all
            </Button>
          </div>

          {incomingRequests.length === 0 ? (
            <div className="aasra-card" style={{ textAlign: 'center', padding: '24px', color: 'var(--color-muted-grey)' }}>
              No incoming donation requests at this time.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {incomingRequests.map((req) => (
                <div
                  key={req.id}
                  className="aasra-card"
                  onClick={() => navigate('/donor/requests')}
                  style={{
                    padding: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <BloodGroupBadge bloodGroup={req.bloodGroup} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14px' }}>{req.hospital}</div>
                      <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>
                        {req.city} · {new Date(req.requiredAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <StatusChip status={req.status} />
                    <StatusChip status={req.urgency} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Donation History Preview (Screen 6) */}
        <div>
          <h2 className="section-heading" style={{ marginBottom: 'var(--space-12)' }}>
            Donation History
          </h2>
          <div className="aasra-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Last confirmed donation</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                {profile?.lastDonationDate
                  ? new Date(profile.lastDonationDate).toLocaleDateString()
                  : 'No confirmed donations yet'}
              </div>
            </div>
            <Button variant="secondary" onClick={() => navigate('/donor/history')}>
              View History
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
