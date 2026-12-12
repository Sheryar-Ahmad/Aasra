import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { AdminSidebar } from '../../components/navigation/AdminSidebar';
import { StatusChip } from '../../components/common/StatusChip';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';
import { SelectField } from '../../components/forms/SelectField';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';

export const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState('');
  const [role, setRole] = useState('all');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    let url = `/admin/users?page=1&limit=50`;
    if (q) url += `&q=${encodeURIComponent(q)}`;
    if (role !== 'all') url += `&role=${role}`;
    if (status !== 'all') url += `&status=${status}`;

    apiRequest(url)
      .then((res) => setUsers(res.data || []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, [role, status]);

  const toggleUserStatus = async (user) => {
    const newStatus = user.accountStatus === 'suspended' ? 'active' : 'suspended';
    const reason = window.prompt(`Enter mandatory reason for changing ${user.name}'s status to ${newStatus}:`);
    if (!reason || !reason.trim()) {
      alert('A reason is mandatory for auditing (FR-82).');
      return;
    }

    try {
      await apiRequest(`/admin/users/${user._id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus, reason: reason.trim() })
      });
      alert(`User status changed to ${newStatus}`);
      fetchUsers();
    } catch (err) {
      alert(err.message || 'Error updating user status');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-warm-ivory)' }}>
      <AdminSidebar />

      <main style={{ flex: 1, padding: 'var(--space-32)' }}>
        <div style={{ marginBottom: 'var(--space-20)' }}>
          <h1 className="main-heading">User Management</h1>
          <p className="supporting-text">Search and manage registered accounts, roles and suspensions.</p>
        </div>

        {/* Filters bar */}
        <div className="aasra-card" style={{ padding: 'var(--space-16)', marginBottom: 'var(--space-20)' }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchUsers();
            }}
            style={{ display: 'flex', gap: 'var(--space-12)', alignItems: 'center', flexWrap: 'wrap' }}
          >
            <div style={{ flex: 1, minWidth: '220px' }}>
              <input
                type="text"
                placeholder="Search by name, email or phone..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                style={{
                  width: '100%',
                  height: '40px',
                  padding: '0 12px',
                  borderRadius: 'var(--radius-input)',
                  border: '1px solid var(--color-soft-stone)',
                  fontSize: '13px'
                }}
              />
            </div>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                borderRadius: 'var(--radius-input)',
                border: '1px solid var(--color-soft-stone)',
                fontSize: '13px'
              }}
            >
              <option value="all">All Roles</option>
              <option value="donor">Donors</option>
              <option value="recipient">Recipients</option>
              <option value="admin">Administrators</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                borderRadius: 'var(--radius-input)',
                border: '1px solid var(--color-soft-stone)',
                fontSize: '13px'
              }}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="deactivated">Deactivated</option>
            </select>

            <Button type="submit" variant="primary" style={{ height: '40px', fontSize: '13px' }}>
              Search
            </Button>
          </form>
        </div>

        {loading ? (
          <LoadingSkeleton count={5} height={60} />
        ) : (
          <div className="aasra-card" style={{ padding: 0, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-stone-tint)', borderBottom: '1px solid var(--color-soft-stone)' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>NAME</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>CONTACT</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>ROLE</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600 }}>STATUS</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, textAlign: 'right' }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--color-soft-stone)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>{u.name}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--color-muted-grey)' }}>
                      {u.email || u.phone || 'N/A'}
                    </td>
                    <td style={{ padding: '12px 16px', textTransform: 'capitalize' }}>{u.role}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <StatusChip status={u.accountStatus} />
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      {u.role !== 'admin' && (
                        <Button
                          variant={u.accountStatus === 'suspended' ? 'secondary' : 'danger'}
                          style={{ height: '32px', fontSize: '12px', padding: '0 12px' }}
                          onClick={() => toggleUserStatus(u)}
                        >
                          {u.accountStatus === 'suspended' ? 'Reactivate' : 'Suspend'}
                        </Button>
                      )}
                    </td>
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
