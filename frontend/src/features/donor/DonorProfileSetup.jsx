import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';
import { SelectField } from '../../components/forms/SelectField';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const CITIES = ['Abbottabad', 'Mansehra', 'Haripur', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Lahore', 'Karachi'];

export const DonorProfileSetup = () => {
  const navigate = useNavigate();

  const [bloodGroup, setBloodGroup] = useState('O+');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [city, setCity] = useState('Abbottabad');
  const [area, setArea] = useState('');
  const [gender, setGender] = useState('prefer_not_to_say');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiRequest('/donors/me')
      .then((res) => {
        if (res.data) {
          setBloodGroup(res.data.bloodGroup || 'O+');
          setCity(res.data.city || 'Abbottabad');
          setArea(res.data.area || '');
          setGender(res.data.gender || 'prefer_not_to_say');
          setAvailable(res.data.available !== false);
          if (res.data.dateOfBirth) setDateOfBirth(res.data.dateOfBirth.split('T')[0]);
          if (res.data.lastDonationDate) setLastDonationDate(res.data.lastDonationDate.split('T')[0]);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!area.trim()) {
      setError('Please enter your area or neighborhood');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await apiRequest('/donors/me', {
        method: 'PUT',
        body: JSON.stringify({
          bloodGroup,
          city,
          area,
          gender,
          dateOfBirth: dateOfBirth || undefined,
          lastDonationDate: lastDonationDate || undefined,
          available
        })
      });

      alert('Donor profile saved successfully!');
      navigate('/donor');
    } catch (err) {
      setError(err.message || 'Error saving donor profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 'var(--space-32) 0', minHeight: 'calc(100vh - 64px)' }}>
      <div className="container" style={{ maxWidth: '540px' }}>
        <div className="aasra-card">
          <h1 className="main-heading" style={{ marginBottom: 'var(--space-4)' }}>
            Donor profile
          </h1>
          <p className="supporting-text" style={{ marginBottom: 'var(--space-20)' }}>
            Fields marked optional can be skipped.
          </p>

          {error && (
            <div
              style={{
                backgroundColor: 'var(--color-crimson-tint)',
                color: 'var(--color-deep-crimson)',
                padding: '10px 14px',
                borderRadius: 'var(--radius-input)',
                fontSize: '13px',
                marginBottom: 'var(--space-16)'
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Blood group grid (Screen 7) */}
            <div style={{ marginBottom: 'var(--space-20)' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>
                Blood group <span style={{ color: 'var(--color-deep-crimson)' }}>*</span>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {BLOOD_GROUPS.map((bg) => (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => setBloodGroup(bg)}
                    style={{
                      height: '40px',
                      borderRadius: '8px',
                      border: `1.5px solid ${bloodGroup === bg ? 'var(--color-deep-crimson)' : 'var(--color-soft-stone)'}`,
                      backgroundColor: bloodGroup === bg ? 'var(--color-crimson-tint)' : 'var(--color-white)',
                      color: bloodGroup === bg ? 'var(--color-deep-crimson)' : 'var(--color-charcoal)',
                      fontWeight: 700,
                      fontSize: '16px',
                      cursor: 'pointer'
                    }}
                  >
                    {bg}
                  </button>
                ))}
              </div>
            </div>

            <InputField
              label="Date of birth (optional)"
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
              <SelectField
                label="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                options={CITIES}
                required
              />
              <InputField
                label="Area"
                placeholder="e.g. Jinnahabad"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
              <SelectField
                label="Gender (optional)"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' },
                  { value: 'prefer_not_to_say', label: 'Prefer not to say' }
                ]}
              />
              <InputField
                label="Last donation (optional)"
                type="date"
                value={lastDonationDate}
                onChange={(e) => setLastDonationDate(e.target.value)}
              />
            </div>

            {/* Available to donate switch */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--space-12) 0',
                borderTop: '1px solid var(--color-soft-stone)',
                margin: 'var(--space-12) 0'
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>Available to donate</div>
                <div style={{ fontSize: '12px', color: 'var(--color-muted-grey)' }}>
                  You can turn this off at any time
                </div>
              </div>

              <input
                type="checkbox"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
                style={{ width: '20px', height: '20px', accentColor: 'var(--color-forest-green)' }}
              />
            </div>

            {/* Disclaimer verbatim (Screen 7) */}
            <div className="disclaimer-banner" style={{ marginBottom: 'var(--space-20)' }}>
              Availability is self-reported. Final eligibility is decided by healthcare professionals.
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? 'Saving...' : 'Save Profile'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
