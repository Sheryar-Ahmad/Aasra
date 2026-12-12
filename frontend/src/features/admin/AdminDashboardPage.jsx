import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { AdminSidebar } from '../../components/navigation/AdminSidebar';
import { StatusChip } from '../../components/common/StatusChip';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiRequest('/admin/stats').catch(() => null),
      apiRequest('/admin/reports?limit=5').catch(() => null)
    ]).then(([statsRes, reportsRes]) => {
      if (statsRes && statsRes.data) setStats(statsRes.data);
      if (reportsRes && reportsRes.data) setReports(reportsRes.data);
      setLoading(false);
    });
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-warm-ivory)' }}>
      <AdminSidebar />

      <main style={{ flex: 1, padding: 'var(--space-32)' }}>
        {/* Header (Web 3 mockup) */}
        <div style={{ marginBottom: 'var(--space-24)' }}>
          <h1 className="main-heading">Dashboard</h1>
          <p className="supporting-text">Platform overview · last 7 days</p>
        </div>

        {loading ? (
          <LoadingSkeleton count={4} height={100} />
        ) : (
          <div>
            {/* 4 Summary Stat Cards (Web 3) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 'var(--space-16)',
                marginBottom: 'var(--space-24)'
              }}
            >
              <div className="aasra-card">
                <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Registered users</div>
                <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '4px' }}>
                  {stats?.registeredUsers || 0}
                </div>
              </div>

              <div className="aasra-card">
                <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Active donors</div>
                <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '4px' }}>
                  {stats?.activeDonors || 0}
                </div>
              </div>

              <div className="aasra-card">
                <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Open requests</div>
                <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--color-pending-amber)', marginTop: '4px' }}>
                  {stats?.openRequests || 0}
                </div>
              </div>

              <div className="aasra-card">
                <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>Open reports</div>
                <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--color-deep-crimson)', marginTop: '4px' }}>
                  {stats?.openReports || 0}
                </div>
              </div>
            </div>

            {/* Split Grid: Weekly Chart & Recent Reports (Web 3) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(300px, 1.2fr) minmax(300px, 1fr)',
                gap: 'var(--space-24)'
              }}
            >
              {/* Requests this week */}
              <div className="aasra-card">
                <h3 className="card-heading" style={{ marginBottom: 'var(--space-20)' }}>
                  Requests this week
                </h3>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    height: '200px',
                    padding: '0 var(--space-16)'
                  }}
                >
                  {(stats?.weeklyRequests || [
                    { day: 'Mon', count: 12 },
                    { day: 'Tue', count: 18 },
                    { day: 'Wed', count: 14 },
                    { day: 'Thu', count: 28 },
                    { day: 'Fri', count: 22 },
                    { day: 'Sat', count: 16 },
                    { day: 'Sun', count: 25 }
                  ]).map((bar) => {
                    const isPeak = bar.day === 'Thu';
                    const heightPercent = Math.min(100, Math.max(20, (bar.count / 30) * 100));
                    return (
                      <div key={bar.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <div
                          style={{
                            width: '28px',
                            height: `${heightPercent}%`,
                            backgroundColor: isPeak ? 'var(--color-deep-crimson)' : 'var(--color-crimson-tint)',
                            borderRadius: '4px'
                          }}
                        />
                        <span style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>{bar.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent reports list (Web 3) */}
              <div className="aasra-card">
                <h3 className="card-heading" style={{ marginBottom: 'var(--space-16)' }}>
                  Recent reports
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {reports.length === 0 ? (
                    <p style={{ color: 'var(--color-muted-grey)', fontSize: '13px' }}>No reports submitted.</p>
                  ) : (
                    reports.map((rep) => (
                      <div
                        key={rep._id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '10px 0',
                          borderBottom: '1px solid var(--color-soft-stone)'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '14px' }}>{rep.reason}</div>
                          <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>
                            User: {rep.reportedUserId?.name || 'User'}
                          </div>
                        </div>
                        <StatusChip status={rep.status} />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
