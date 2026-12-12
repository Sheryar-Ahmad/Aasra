import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { AdminSidebar } from '../../components/navigation/AdminSidebar';
import { StatusChip } from '../../components/common/StatusChip';
import { Button } from '../../components/common/Button';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';

export const AdminReportsPage = () => {
  const [activeTab, setActiveTab] = useState('open');
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionReason, setActionReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchReports = () => {
    setLoading(true);
    let url = '/admin/reports';
    if (activeTab !== 'all') url += `?status=${activeTab}`;

    apiRequest(url)
      .then((res) => {
        const list = res.data || [];
        setReports(list);
        if (list.length > 0) setSelectedReport(list[0]);
        else setSelectedReport(null);
      })
      .catch(() => setReports([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
  }, [activeTab]);

  const handleAction = async (actionType) => {
    if (!selectedReport) return;
    const promptReason = actionReason.trim() || window.prompt(`Enter reason for action '${actionType}':`);
    if (!promptReason) {
      alert('A reason is mandatory for administrator actions (FR-82).');
      return;
    }

    setActionLoading(true);
    try {
      if (actionType === 'suspend') {
        // Suspend user and mark report in_review or resolved
        await apiRequest(`/admin/users/${selectedReport.reportedUserId?._id || selectedReport.reportedUserId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'suspended', reason: promptReason })
        });
        await apiRequest(`/admin/reports/${selectedReport._id}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'resolved', resolution: `Account suspended: ${promptReason}` })
        });
        alert('User account suspended and recorded in audit log.');
      } else if (actionType === 'warn') {
        await apiRequest(`/admin/reports/${selectedReport._id}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'resolved', resolution: `Warning issued: ${promptReason}` })
        });
        alert('Warning recorded in audit log.');
      } else if (actionType === 'dismiss') {
        await apiRequest(`/admin/reports/${selectedReport._id}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'dismissed', resolution: `Dismissed: ${promptReason}` })
        });
        alert('Report dismissed and recorded in audit log.');
      }

      setActionReason('');
      fetchReports();
    } catch (err) {
      alert(err.message || 'Error processing administrator action');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-warm-ivory)' }}>
      <AdminSidebar />

      <main style={{ flex: 1, padding: 'var(--space-32)' }}>
        {/* Header (Web 4 mockup) */}
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <h1 className="main-heading">Reports</h1>
          <p className="supporting-text">Review and act on reported accounts</p>
        </div>

        {/* Status Filter Tabs (Web 4) */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: 'var(--space-20)' }}>
          {['open', 'in_review', 'resolved'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 18px',
                borderRadius: '16px',
                border: activeTab === tab ? '1.5px solid var(--color-deep-crimson)' : '1px solid var(--color-soft-stone)',
                backgroundColor: activeTab === tab ? 'var(--color-white)' : 'transparent',
                color: activeTab === tab ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)',
                fontWeight: 600,
                fontSize: '13px',
                textTransform: 'capitalize',
                cursor: 'pointer'
              }}
            >
              {tab.replace('_', ' ')}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSkeleton count={4} height={80} />
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(400px, 1.4fr) minmax(320px, 1fr)',
              gap: 'var(--space-24)',
              alignItems: 'start'
            }}
          >
            {/* Left: Table of Reports (Web 4 mockup) */}
            <div className="aasra-card" style={{ padding: '0', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-soft-stone)', backgroundColor: 'var(--color-stone-tint)' }}>
                    <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--color-muted-grey)' }}>REPORT</th>
                    <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--color-muted-grey)' }}>REPORTED USER</th>
                    <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--color-muted-grey)' }}>REASON</th>
                    <th style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--color-muted-grey)' }}>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ padding: '24px', textAlign: 'center', color: 'var(--color-muted-grey)' }}>
                        No reports found for status: {activeTab}
                      </td>
                    </tr>
                  ) : (
                    reports.map((rep, idx) => {
                      const isSelected = selectedReport?._id === rep._id;
                      const reportCode = `R-${2041 - idx}`;
                      return (
                        <tr
                          key={rep._id}
                          onClick={() => setSelectedReport(rep)}
                          style={{
                            borderBottom: '1px solid var(--color-soft-stone)',
                            backgroundColor: isSelected ? 'var(--color-crimson-tint)' : 'transparent',
                            cursor: 'pointer'
                          }}
                        >
                          <td style={{ padding: '12px 16px', fontWeight: 600 }}>{reportCode}</td>
                          <td style={{ padding: '12px 16px' }}>{rep.reportedUserId?.name || 'User'}</td>
                          <td style={{ padding: '12px 16px' }}>{rep.reason}</td>
                          <td style={{ padding: '12px 16px' }}>
                            <StatusChip status={rep.status} />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Right: Detail Action Panel (Web 4 mockup) */}
            {selectedReport ? (
              <div className="aasra-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-16)' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 700 }}>
                    Report R-2041
                  </h3>
                  <StatusChip status={selectedReport.status} />
                </div>

                <div style={{ fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: 'var(--space-20)' }}>
                  <div>
                    <span style={{ color: 'var(--color-muted-grey)' }}>Reporter:</span>
                    <div style={{ fontWeight: 600 }}>
                      {selectedReport.reporterId?.name || 'Unknown'} ({selectedReport.reporterId?.role || 'User'})
                    </div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-muted-grey)' }}>Reported user:</span>
                    <div style={{ fontWeight: 600 }}>
                      {selectedReport.reportedUserId?.name || 'Unknown'} ({selectedReport.reportedUserId?.role || 'User'})
                    </div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-muted-grey)' }}>Reason:</span>
                    <div style={{ fontWeight: 600, color: 'var(--color-deep-crimson)' }}>
                      {selectedReport.reason}
                    </div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--color-muted-grey)' }}>Description:</span>
                    <div style={{ marginTop: '2px', lineHeight: 1.4 }}>
                      {selectedReport.description || 'No description provided.'}
                    </div>
                  </div>
                </div>

                {/* Actions (Web 4) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Button
                    variant="primary"
                    fullWidth
                    disabled={actionLoading}
                    onClick={() => handleAction('suspend')}
                  >
                    Suspend Account
                  </Button>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <Button
                      variant="neutral"
                      style={{ flex: 1 }}
                      disabled={actionLoading}
                      onClick={() => handleAction('dismiss')}
                    >
                      Dismiss
                    </Button>
                    <Button
                      variant="secondary"
                      style={{ flex: 1 }}
                      disabled={actionLoading}
                      onClick={() => handleAction('warn')}
                    >
                      Warn
                    </Button>
                  </div>
                </div>

                <div style={{ marginTop: 'var(--space-16)', fontSize: '12px', color: 'var(--color-muted-grey)', textAlign: 'center' }}>
                  Every action is recorded in the audit log.
                </div>
              </div>
            ) : (
              <div className="aasra-card" style={{ textAlign: 'center', color: 'var(--color-muted-grey)', padding: '32px' }}>
                Select a report to view details and take moderation action.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
