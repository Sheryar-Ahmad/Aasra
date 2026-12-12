import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { StatusChip } from '../../components/common/StatusChip';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';

export const DonorHistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/donors/me/history')
      .then((res) => setHistory(res.data || []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  const totalDonations = history.length;
  const lastDonationDate = history.length > 0 ? new Date(history[0].donationDate).toLocaleDateString() : 'N/A';

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        <h1 className="main-heading" style={{ marginBottom: 'var(--space-8)' }}>
          Donation History
        </h1>
        <p className="supporting-text" style={{ marginBottom: 'var(--space-20)' }}>
          Only donations confirmed by both parties are recorded in your official history.
        </p>

        {/* Stats Summary (Screen 10) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)', marginBottom: 'var(--space-24)' }}>
          <div className="aasra-card">
            <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Confirmed donations</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--color-deep-crimson)', marginTop: '4px' }}>
              {totalDonations}
            </div>
          </div>
          <div className="aasra-card">
            <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Last donation</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-charcoal)', marginTop: '8px' }}>
              {lastDonationDate}
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton count={3} height={80} />
        ) : history.length === 0 ? (
          <EmptyState
            title="No confirmed donations"
            description="When a donation takes place and both you and the recipient confirm it, it will appear here."
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {history.map((item) => (
              <div
                key={item.id}
                className="aasra-card"
                style={{
                  padding: 'var(--space-16)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 700 }}>Donation confirmed</span>
                    <span style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                      {item.referenceCode} · {new Date(item.donationDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--color-charcoal)' }}>
                    {item.hospital} ({item.units} units of {item.bloodGroup})
                  </div>
                </div>

                <StatusChip status="Fulfilled" />
              </div>
            ))}
          </div>
        )}

        {/* Informational notice (Screen 10) */}
        <div className="disclaimer-banner" style={{ marginTop: 'var(--space-24)' }}>
          Only confirmed donations are shown as completed. Accepted requests that are not yet confirmed appear under Requests.
        </div>
      </div>
    </div>
  );
};
