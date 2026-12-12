import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { StatusChip } from '../../components/common/StatusChip';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { X, CheckCircle } from 'lucide-react';

export const DonorRequestsPage = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchRequests = () => {
    setLoading(true);
    let url = '/requests/my?box=incoming';
    if (activeTab !== 'all') url += `&status=${activeTab}`;

    apiRequest(url)
      .then((res) => setRequests(res.data || []))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRequests();
  }, [activeTab]);

  const handleRespond = async (response) => {
    if (!selectedRequest) return;
    setActionLoading(true);
    try {
      await apiRequest(`/requests/${selectedRequest.id}/respond`, {
        method: 'POST',
        body: JSON.stringify({ response })
      });
      alert(`Request has been ${response}`);
      setIsDetailOpen(false);
      fetchRequests();
    } catch (err) {
      alert(err.message || 'Error responding to request');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmFulfilment = async () => {
    if (!selectedRequest) return;
    setActionLoading(true);
    try {
      await apiRequest(`/requests/${selectedRequest.id}/confirm-fulfilment`, {
        method: 'POST',
        body: JSON.stringify({ outcome: 'completed' })
      });
      alert('Confirmation submitted! Once both parties confirm, this donation is completed.');
      setIsDetailOpen(false);
      fetchRequests();
    } catch (err) {
      alert(err.message || 'Error confirming fulfilment');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 className="main-heading" style={{ marginBottom: 'var(--space-8)' }}>
          Incoming Requests
        </h1>
        <p className="supporting-text" style={{ marginBottom: 'var(--space-20)' }}>
          Review and respond to blood donation requests directed to you.
        </p>

        {/* Tab Filters (Screen 8) */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--color-soft-stone)', paddingBottom: '12px', marginBottom: 'var(--space-20)' }}>
          {['pending', 'accepted', 'all'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 16px',
                borderRadius: '16px',
                border: 'none',
                backgroundColor: activeTab === tab ? 'var(--color-crimson-tint)' : 'transparent',
                color: activeTab === tab ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)',
                fontWeight: activeTab === tab ? 700 : 500,
                fontSize: '13px',
                textTransform: 'capitalize',
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSkeleton count={3} height={90} />
        ) : requests.length === 0 ? (
          <EmptyState
            title="No incoming requests"
            description="You have no requests matching this status."
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {requests.map((req) => (
              <div
                key={req.id}
                className="aasra-card"
                onClick={() => {
                  setSelectedRequest(req);
                  setIsDetailOpen(true);
                }}
                style={{
                  padding: 'var(--space-16)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid var(--color-soft-stone)'
                }}
              >
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <BloodGroupBadge bloodGroup={req.bloodGroup} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '15px' }}>{req.hospital}</div>
                    <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                      Requested by {req.requesterName} · {req.city} · {new Date(req.requiredAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <StatusChip status={req.status} />
                  <StatusChip status={req.urgency} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Screen 9: Request Details Modal */}
      {isDetailOpen && selectedRequest && (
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
          <div
            className="aasra-card"
            style={{
              maxWidth: '480px',
              width: '100%',
              position: 'relative',
              padding: 'var(--space-24)'
            }}
          >
            <button
              onClick={() => setIsDetailOpen(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-muted-grey)'
              }}
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Request details</h2>
                <p style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                  Reference {selectedRequest.referenceCode}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <StatusChip status={selectedRequest.status} />
                <StatusChip status={selectedRequest.urgency} />
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--color-stone-tint)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-16)',
                marginBottom: 'var(--space-16)',
                fontSize: '14px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Requested Blood</span>
                <span style={{ fontWeight: 700, color: 'var(--color-deep-crimson)' }}>
                  {selectedRequest.bloodGroup} ({selectedRequest.units} units)
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Hospital</span>
                <span style={{ fontWeight: 600 }}>{selectedRequest.hospital}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Location</span>
                <span style={{ fontWeight: 600 }}>{selectedRequest.area}, {selectedRequest.city}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Required date</span>
                <span style={{ fontWeight: 600 }}>{new Date(selectedRequest.requiredAt).toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Requested by</span>
                <span style={{ fontWeight: 600 }}>{selectedRequest.requesterName}</span>
              </div>
              {selectedRequest.details && (
                <div style={{ padding: '6px 0' }}>
                  <div style={{ color: 'var(--color-muted-grey)', fontSize: '12px' }}>Details</div>
                  <div style={{ fontSize: '13px', marginTop: '2px' }}>{selectedRequest.details}</div>
                </div>
              )}
            </div>

            {/* Disclaimer verbatim (Screen 9) */}
            <div className="disclaimer-banner" style={{ marginBottom: 'var(--space-16)' }}>
              Accepting means you are willing to coordinate. It does not guarantee that a donation will take place.
            </div>

            {selectedRequest.status === 'pending' ? (
              <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
                <Button
                  variant="secondary"
                  fullWidth
                  disabled={actionLoading}
                  onClick={() => handleRespond('rejected')}
                >
                  Reject Request
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  disabled={actionLoading}
                  onClick={() => handleRespond('accepted')}
                >
                  Accept Request
                </Button>
              </div>
            ) : ['accepted', 'fulfilment_pending'].includes(selectedRequest.status) ? (
              <Button
                variant="primary"
                fullWidth
                disabled={actionLoading}
                onClick={handleConfirmFulfilment}
              >
                Confirm Donation Completed
              </Button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
