import React, { useState, useEffect } from 'react';
import { X, MapPin, ShieldAlert, Ban, CheckCircle } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { StatusChip } from '../../components/common/StatusChip';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';

export const DonorProfileModal = ({ isOpen, donorId, onClose, onRequest }) => {
  const [donor, setDonor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reporting, setReporting] = useState(false);
  const [reportReason, setReportReason] = useState('Asked for payment');
  const [reportSuccess, setReportSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && donorId) {
      setLoading(true);
      setReporting(false);
      setReportSuccess(false);
      apiRequest(`/donors/${donorId}`)
        .then((res) => setDonor(res.data))
        .catch(() => setDonor(null))
        .finally(() => setLoading(false));
    }
  }, [isOpen, donorId]);

  if (!isOpen) return null;

  const handleReport = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/reports', {
        method: 'POST',
        body: JSON.stringify({
          reportedUserId: donorId,
          reason: reportReason,
          description: `Reported from donor profile modal: ${reportReason}`
        })
      });
      setReportSuccess(true);
      setTimeout(() => setReporting(false), 2000);
    } catch (err) {
      alert(err.message || 'Error submitting report');
    }
  };

  const handleBlock = async () => {
    if (window.confirm('Are you sure you want to block this user? They will no longer be visible to you.')) {
      try {
        await apiRequest(`/blocks/${donorId}`, { method: 'POST' });
        alert('User blocked successfully.');
        onClose();
      } catch (err) {
        alert(err.message || 'Error blocking user');
      }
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
          maxWidth: '460px',
          width: '100%',
          position: 'relative',
          padding: 'var(--space-24)'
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
          <LoadingSkeleton count={3} height={60} />
        ) : !donor ? (
          <p style={{ textAlign: 'center', color: 'var(--color-muted-grey)' }}>Donor profile could not be loaded.</p>
        ) : (
          <div>
            {/* Header info (Screen 14) */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-20)' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-crimson-tint)',
                  color: 'var(--color-deep-crimson)',
                  margin: '0 auto var(--space-12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  fontWeight: 700
                }}
              >
                {donor.name.slice(0, 2).toUpperCase()}
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 700 }}>{donor.name}</h2>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '6px' }}>
                <StatusChip status="Available" />
                <BloodGroupBadge bloodGroup={donor.bloodGroup} />
              </div>
            </div>

            {/* Profile fields table (Screen 14) */}
            <div
              style={{
                backgroundColor: 'var(--color-stone-tint)',
                borderRadius: 'var(--radius-input)',
                padding: 'var(--space-16)',
                marginBottom: 'var(--space-16)',
                fontSize: '14px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>City</span>
                <span style={{ fontWeight: 600 }}>{donor.city}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Area</span>
                <span style={{ fontWeight: 600 }}>{donor.area}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Donated before</span>
                <span style={{ fontWeight: 600 }}>{donor.donatedBefore ? 'Yes' : 'First-time donor'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Profile freshness</span>
                <span style={{ fontWeight: 600 }}>Recently updated</span>
              </div>
            </div>

            {/* Privacy notice verbatim (Screen 14) */}
            <div
              style={{
                backgroundColor: 'var(--color-white)',
                border: '1px dashed var(--color-soft-stone)',
                borderRadius: 'var(--radius-small)',
                padding: '10px 12px',
                fontSize: '12px',
                color: 'var(--color-muted-grey)',
                marginBottom: 'var(--space-20)',
                lineHeight: 1.4
              }}
            >
              🔒 <strong>Contact details are private.</strong> They are shared only after the donor accepts your request.
            </div>

            {reporting ? (
              <form onSubmit={handleReport} style={{ marginBottom: 'var(--space-16)' }}>
                <p style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>Why are you reporting this user?</p>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  style={{ width: '100%', height: '38px', borderRadius: '8px', border: '1px solid var(--color-soft-stone)', marginBottom: '8px', padding: '0 8px' }}
                >
                  <option value="Asked for payment">Asked for payment</option>
                  <option value="Harassment or abuse">Harassment or abuse</option>
                  <option value="Fake or suspicious profile">Fake or suspicious profile</option>
                  <option value="Inappropriate content">Inappropriate content</option>
                  <option value="Other">Other</option>
                </select>
                {reportSuccess && <p style={{ color: 'var(--color-forest-green)', fontSize: '12px' }}>Report submitted to administrators.</p>}
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <Button type="button" variant="neutral" onClick={() => setReporting(false)} style={{ height: '36px', fontSize: '12px' }}>Cancel</Button>
                  <Button type="submit" variant="danger" style={{ height: '36px', fontSize: '12px' }}>Submit Report</Button>
                </div>
              </form>
            ) : (
              <Button
                variant="primary"
                fullWidth
                onClick={() => onRequest(donor)}
                style={{ marginBottom: 'var(--space-12)' }}
              >
                Send Request
              </Button>
            )}

            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', fontSize: '12px', color: 'var(--color-muted-grey)' }}>
              <button
                onClick={() => setReporting(true)}
                style={{ background: 'none', border: 'none', color: 'var(--color-muted-grey)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <ShieldAlert size={14} /> Report
              </button>
              <button
                onClick={handleBlock}
                style={{ background: 'none', border: 'none', color: 'var(--color-muted-grey)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Ban size={14} /> Block
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
