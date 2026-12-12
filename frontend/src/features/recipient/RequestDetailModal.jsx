import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Clock, MapPin, Phone, AlertCircle } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { StatusChip } from '../../components/common/StatusChip';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { ConfirmationDialog } from '../../components/common/ConfirmationDialog';

export const RequestDetailModal = ({ isOpen, requestId, onClose, onRefresh }) => {
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const loadDetails = () => {
    if (requestId) {
      setLoading(true);
      apiRequest(`/requests/${requestId}`)
        .then((res) => setRequest(res.data))
        .catch(() => setRequest(null))
        .finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    if (isOpen && requestId) {
      loadDetails();
    }
  }, [isOpen, requestId]);

  if (!isOpen) return null;

  const handleConfirmFulfilment = async () => {
    setActionLoading(true);
    try {
      await apiRequest(`/requests/${requestId}/confirm-fulfilment`, {
        method: 'POST',
        body: JSON.stringify({ outcome: 'completed' })
      });
      alert('Confirmation recorded! Once both parties confirm, the request is marked Fulfilled.');
      loadDetails();
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.message || 'Error confirming fulfilment');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancelRequest = async () => {
    setIsCancelDialogOpen(false);
    setActionLoading(true);
    try {
      await apiRequest(`/requests/${requestId}/cancel`, {
        method: 'PATCH',
        body: JSON.stringify({ reason: 'Cancelled by recipient' })
      });
      alert('Request cancelled successfully');
      loadDetails();
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.message || 'Error cancelling request');
    } finally {
      setActionLoading(false);
    }
  };

  return (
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
          maxWidth: '500px',
          width: '100%',
          position: 'relative',
          padding: 'var(--space-24)',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
      >
        <button
          onClick={onClose}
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

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--color-muted-grey)' }}>Loading request details...</p>
        ) : !request ? (
          <p style={{ textAlign: 'center', color: 'var(--color-muted-grey)' }}>Could not load request details.</p>
        ) : (
          <div>
            {/* Header (Screen A3) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-16)' }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Request {request.referenceCode}</h2>
                <p style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                  {request.units} units · {request.hospital}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <StatusChip status={request.status} />
                <StatusChip status={request.urgency} />
              </div>
            </div>

            {/* Revealed Contact Details (FR-72) */}
            {request.donor.phone ? (
              <div
                style={{
                  backgroundColor: 'var(--color-green-tint)',
                  border: '1px solid var(--color-forest-green)',
                  borderRadius: 'var(--radius-input)',
                  padding: 'var(--space-12) var(--space-16)',
                  marginBottom: 'var(--space-16)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-forest-green)', fontWeight: 600, fontSize: '14px' }}>
                  <Phone size={16} /> Donor Contact Revealed:
                </div>
                <div style={{ marginTop: '4px', fontSize: '15px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                  {request.donor.name}: {request.donor.phone}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)', marginTop: '2px' }}>
                  Please call the donor to coordinate blood donation time.
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: 'var(--color-stone-tint)',
                  borderRadius: 'var(--radius-input)',
                  padding: '10px 14px',
                  fontSize: '12px',
                  color: 'var(--color-muted-grey)',
                  marginBottom: 'var(--space-16)'
                }}
              >
                Donor contact details remain private until the donor accepts this request.
              </div>
            )}

            {/* Timeline Tracking (Screen A3) */}
            <div style={{ margin: 'var(--space-16) 0' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: 'var(--space-12)' }}>Request Progress</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* 1. Request sent */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CheckCircle size={18} color="var(--color-forest-green)" style={{ marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>Request sent</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>
                      {new Date(request.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* 2. Accepted by donor */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CheckCircle
                    size={18}
                    color={['accepted', 'fulfilment_pending', 'fulfilled'].includes(request.status) ? 'var(--color-forest-green)' : 'var(--color-soft-stone)'}
                    style={{ marginTop: '2px' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>
                      {['accepted', 'fulfilment_pending', 'fulfilled'].includes(request.status)
                        ? `Accepted by ${request.donor.name}`
                        : 'Awaiting donor response'}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>
                      {request.donor.phone ? 'Contact details now shared' : 'Not yet accepted'}
                    </div>
                  </div>
                </div>

                {/* 3. Both confirm */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CheckCircle
                    size={18}
                    color={request.status === 'fulfilled' ? 'var(--color-forest-green)' : 'var(--color-soft-stone)'}
                    style={{ marginTop: '2px' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>Donation confirmed by both</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>
                      {request.status === 'fulfilled'
                        ? 'Confirmed completed'
                        : request.status === 'fulfilment_pending'
                        ? 'Confirmation pending from one party'
                        : 'Not yet confirmed'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer verbatim (Screen A3) */}
            <div className="disclaimer-banner" style={{ marginBottom: 'var(--space-16)' }}>
              Accepted does not mean fulfilled. Confirm only after the donation happens.
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
              {['accepted', 'fulfilment_pending'].includes(request.status) && (
                <Button
                  variant="primary"
                  fullWidth
                  disabled={actionLoading}
                  onClick={handleConfirmFulfilment}
                >
                  Confirm Donation Completed
                </Button>
              )}

              {['pending', 'accepted'].includes(request.status) && (
                <Button
                  variant="text"
                  style={{ color: 'var(--color-deep-crimson)' }}
                  onClick={() => setIsCancelDialogOpen(true)}
                >
                  Cancel request
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Screen A8: Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isCancelDialogOpen}
        title="Cancel this request?"
        message="The donor will be notified. This cannot be undone."
        confirmLabel="Cancel Request"
        cancelLabel="Keep It"
        isDangerous
        onConfirm={handleCancelRequest}
        onCancel={() => setIsCancelDialogOpen(false)}
      />
    </div>
  );
};
