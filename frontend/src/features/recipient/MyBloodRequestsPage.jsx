import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { StatusChip } from '../../components/common/StatusChip';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { RequestDetailModal } from './RequestDetailModal';

export const MyBloodRequestsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const fetchRequests = () => {
    setLoading(true);
    let url = '/requests/my';
    if (activeTab !== 'all') url += `?status=${activeTab}`;

    apiRequest(url)
      .then((res) => setRequests(res.data || []))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRequests();
  }, [activeTab]);

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'pending', label: 'Pending' },
    { id: 'accepted', label: 'Accepted' },
    { id: 'fulfilled', label: 'Fulfilled' },
    { id: 'cancelled', label: 'Cancelled' }
  ];

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 className="main-heading" style={{ marginBottom: 'var(--space-8)' }}>
          My Blood Requests
        </h1>
        <p className="supporting-text" style={{ marginBottom: 'var(--space-20)' }}>
          Track sent blood requests, coordinator details and confirmation status.
        </p>

        {/* Status Filter Tabs (Screen 16) */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            borderBottom: '1px solid var(--color-soft-stone)',
            paddingBottom: '12px',
            marginBottom: 'var(--space-20)',
            overflowX: 'auto'
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '16px',
                border: 'none',
                backgroundColor: activeTab === tab.id ? 'var(--color-crimson-tint)' : 'transparent',
                color: activeTab === tab.id ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)',
                fontWeight: activeTab === tab.id ? 700 : 500,
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSkeleton count={3} height={100} />
        ) : requests.length === 0 ? (
          <EmptyState
            title="No requests found"
            description="You have not created any requests under this status."
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {requests.map((req) => (
              <div
                key={req.id}
                className="aasra-card"
                onClick={() => {
                  setSelectedRequestId(req.id);
                  setIsDetailOpen(true);
                }}
                style={{
                  padding: 'var(--space-16)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'transform 100ms ease-out',
                  border: '1px solid var(--color-soft-stone)'
                }}
              >
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <BloodGroupBadge bloodGroup={req.bloodGroup} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '15px' }}>
                      To: {req.targetDonorName}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                      {req.hospital} · {new Date(req.requiredAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <StatusChip status={req.status} />
                  <StatusChip status={req.urgency} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <RequestDetailModal
        isOpen={isDetailOpen}
        requestId={selectedRequestId}
        onClose={() => setIsDetailOpen(false)}
        onRefresh={fetchRequests}
      />
    </div>
  );
};
