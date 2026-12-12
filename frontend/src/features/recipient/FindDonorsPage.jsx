import React, { useState, useEffect } from 'react';
import { MapPin, Clock } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { StatusChip } from '../../components/common/StatusChip';
import { BloodGroupBadge } from '../../components/common/BloodGroupBadge';
import { EmptyState } from '../../components/common/EmptyState';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton';
import { SelectField } from '../../components/forms/SelectField';
import { InputField } from '../../components/forms/InputField';
import { DonorProfileModal } from './DonorProfileModal';
import { CreateBloodRequestModal } from './CreateBloodRequestModal';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const CITIES = ['Abbottabad', 'Mansehra', 'Haripur', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Lahore', 'Karachi'];

export const FindDonorsPage = () => {
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [city, setCity] = useState('Abbottabad');
  const [area, setArea] = useState('');
  const [donors, setDonors] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 20 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Modals state
  const [selectedDonorId, setSelectedDonorId] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [requestTargetDonor, setRequestTargetDonor] = useState(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const performSearch = async (e) => {
    if (e) e.preventDefault();
    if (!bloodGroup || !city) {
      setError('Please select both a blood group and a city');
      return;
    }

    setError('');
    setLoading(true);

    try {
      let query = `/donors?bloodGroup=${encodeURIComponent(bloodGroup)}&city=${encodeURIComponent(city)}`;
      if (area.trim()) query += `&area=${encodeURIComponent(area.trim())}`;

      const res = await apiRequest(query);
      setDonors(res.data || []);
      setMeta(res.meta || { total: res.data ? res.data.length : 0 });
    } catch (err) {
      setError(err.message || 'Error searching donors');
      setDonors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    performSearch();
  }, []);

  const getInitials = (name) => {
    if (!name) return 'D';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container">
        {/* Page Title */}
        <div style={{ marginBottom: 'var(--space-24)' }}>
          <h1 className="main-heading" style={{ marginBottom: 'var(--space-4)' }}>
            Find Blood Donors
          </h1>
          <p className="supporting-text" style={{ fontSize: '15px' }}>
            Search voluntary donors by blood group and location.
          </p>
        </div>

        {/* 2-Column Responsive Layout (Section 6.10 & Web 2 mockup) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(280px, 320px) 1fr',
            gap: 'var(--space-24)',
            alignItems: 'start'
          }}
        >
          {/* Left Panel: Filters (Web 2 mockup) */}
          <div className="aasra-card">
            <h2 className="section-heading" style={{ marginBottom: 'var(--space-16)' }}>
              Filters
            </h2>

            <form onSubmit={performSearch}>
              <SelectField
                label="Blood group"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                options={BLOOD_GROUPS}
                required
              />

              <SelectField
                label="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                options={CITIES}
                required
              />

              <InputField
                label="Area (optional)"
                placeholder="Enter area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />

              <Button type="submit" variant="primary" fullWidth disabled={loading}>
                {loading ? 'Searching...' : 'Search Donors'}
              </Button>
            </form>

            {/* Disclaimer box verbatim (Section 6.18 & Web 2) */}
            <div className="disclaimer-banner">
              Blood group search is preliminary, not a medical compatibility check.
            </div>
          </div>

          {/* Right Panel: Results Grid (Web 2 mockup) */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 'var(--space-16)'
              }}
            >
              <h2 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                {meta.total} available donors
              </h2>
            </div>

            {loading ? (
              <LoadingSkeleton count={4} height={120} />
            ) : error ? (
              <div
                style={{
                  backgroundColor: 'var(--color-crimson-tint)',
                  color: 'var(--color-deep-crimson)',
                  padding: '16px',
                  borderRadius: 'var(--radius-card)',
                  marginBottom: 'var(--space-16)'
                }}
              >
                {error}
              </div>
            ) : donors.length === 0 ? (
              <EmptyState
                title="No donors found"
                description={`There are no available ${bloodGroup} donors in ${city} right now. Try another area or check again later.`}
                actionLabel="Reset Search"
                onAction={() => {
                  setArea('');
                  performSearch();
                }}
              />
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: 'var(--space-16)'
                }}
              >
                {donors.map((donor) => (
                  <div
                    key={donor.id}
                    className="aasra-card"
                    style={{
                      padding: 'var(--space-16)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 'var(--space-12)'
                    }}
                  >
                    {/* Donor Card Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-crimson-tint)',
                            color: 'var(--color-deep-crimson)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '15px'
                          }}
                        >
                          {getInitials(donor.name)}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontWeight: 600, fontSize: '15px' }}>{donor.name}</span>
                          </div>
                          <div style={{ marginTop: '3px' }}>
                            <StatusChip status="Available" />
                          </div>
                        </div>
                      </div>

                      <BloodGroupBadge bloodGroup={donor.bloodGroup} />
                    </div>

                    {/* Location & Freshness */}
                    <div style={{ fontSize: '13px', color: 'var(--color-muted-grey)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <MapPin size={14} />
                        <span>{donor.city}{donor.area ? `, ${donor.area}` : ''}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={14} />
                        <span>Updated recently</span>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div style={{ display: 'flex', gap: 'var(--space-8)', marginTop: '4px' }}>
                      <Button
                        variant="secondary"
                        style={{ flex: 1, height: '38px', fontSize: '13px' }}
                        onClick={() => {
                          setSelectedDonorId(donor.id);
                          setIsProfileModalOpen(true);
                        }}
                      >
                        View Profile
                      </Button>
                      <Button
                        variant="primary"
                        style={{ flex: 1, height: '38px', fontSize: '13px' }}
                        onClick={() => {
                          setRequestTargetDonor(donor);
                          setIsRequestModalOpen(true);
                        }}
                      >
                        Send Request
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <DonorProfileModal
        isOpen={isProfileModalOpen}
        donorId={selectedDonorId}
        onClose={() => setIsProfileModalOpen(false)}
        onRequest={(donorData) => {
          setIsProfileModalOpen(false);
          setRequestTargetDonor(donorData);
          setIsRequestModalOpen(true);
        }}
      />

      <CreateBloodRequestModal
        isOpen={isRequestModalOpen}
        targetDonor={requestTargetDonor}
        onClose={() => setIsRequestModalOpen(false)}
        onSuccess={() => {
          setIsRequestModalOpen(false);
        }}
      />
    </div>
  );
};
