import React, { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';
import { AdminSidebar } from '../../components/navigation/AdminSidebar';
import { StatusChip } from '../../components/common/StatusChip';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';

const statuses = ['all', 'pending', 'accepted', 'rejected', 'fulfilment_pending', 'fulfilled', 'cancelled', 'expired'];

export const AdminRequestsPage = () => {
  const [status, setStatus] = useState('all');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const query = new URLSearchParams({ limit: '50' });
    if (status !== 'all') query.set('status', status);
    apiRequest(`/admin/requests?${query.toString()}`)
      .then((res) => { if (active) setRequests(Array.isArray(res.data) ? res.data : []); })
      .catch((err) => { if (active) { setRequests([]); setError(err.message || 'Unable to load requests.'); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [status]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-warm-ivory)' }}>
      <AdminSidebar />
      <main style={{ flex: 1, minWidth: 0, padding: 'var(--space-32)' }}>
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <h1 className="main-heading">Blood Requests</h1>
          <p className="supporting-text">Monitor requests across the platform.</p>
        </div>
        <label style={{ display: 'block', marginBottom: 'var(--space-16)', fontSize: '13px', fontWeight: 600 }}>
          Filter by status{' '}
          <select value={status} onChange={(event) => setStatus(event.target.value)} style={{ marginLeft: 8, padding: 8, border: '1px solid var(--color-soft-stone)', borderRadius: 'var(--radius-input)' }}>
            {statuses.map((value) => <option key={value} value={value}>{value.replaceAll('_', ' ')}</option>)}
          </select>
        </label>
        {error && <div role="alert" className="aasra-card" style={{ color: 'var(--color-deep-crimson)', marginBottom: 16 }}>{error}</div>}
        {loading ? <LoadingSkeleton count={5} height={64} /> : (
          <div className="aasra-card" style={{ padding: 0, overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead><tr style={{ backgroundColor: 'var(--color-stone-tint)' }}>
                {['REFERENCE', 'RECIPIENT', 'DONOR', 'BLOOD GROUP', 'LOCATION', 'REQUIRED', 'STATUS'].map((label) => <th key={label} style={{ padding: '12px 14px', fontWeight: 600 }}>{label}</th>)}
              </tr></thead>
              <tbody>
                {requests.length === 0 ? <tr><td colSpan="7" style={{ padding: 24, textAlign: 'center', color: 'var(--color-muted-grey)' }}>No requests found.</td></tr> : requests.map((request) => (
                  <tr key={request._id} style={{ borderTop: '1px solid var(--color-soft-stone)' }}>
                    <td style={{ padding: '12px 14px', fontWeight: 600 }}>{request.referenceCode || '—'}</td>
                    <td style={{ padding: '12px 14px' }}>{request.recipientId?.name || 'Unknown'}</td>
                    <td style={{ padding: '12px 14px' }}>{request.targetDonorId?.name || 'Unknown'}</td>
                    <td style={{ padding: '12px 14px' }}>{request.bloodGroup || '—'} · {request.units || 0} unit(s)</td>
                    <td style={{ padding: '12px 14px' }}>{[request.city, request.hospital].filter(Boolean).join(' · ') || '—'}</td>
                    <td style={{ padding: '12px 14px' }}>{request.requiredAt ? new Date(request.requiredAt).toLocaleDateString() : '—'}</td>
                    <td style={{ padding: '12px 14px' }}><StatusChip status={request.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};
