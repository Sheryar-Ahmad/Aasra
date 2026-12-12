import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/InputField';
import { SelectField } from '../../components/forms/SelectField';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const URGENCIES = [
  { value: 'routine', label: 'Routine' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'emergency', label: 'Emergency' }
];

export const CreateBloodRequestModal = ({ isOpen, targetDonor, onClose, onSuccess }) => {
  const [step, setStep] = useState(1); // 1: form, 2: review (Screen A2)
  const [bloodGroup, setBloodGroup] = useState('');
  const [units, setUnits] = useState(1);
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [hospital, setHospital] = useState('');
  const [requiredDate, setRequiredDate] = useState('');
  const [urgency, setUrgency] = useState('urgent');
  const [details, setDetails] = useState('');
  const [confirmedCorrect, setConfirmedCorrect] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (targetDonor) {
      setBloodGroup(targetDonor.bloodGroup || 'O+');
      setCity(targetDonor.city || 'Abbottabad');
      setArea(targetDonor.area || '');
      setHospital('Ayub Teaching Hospital');
      // Set tomorrow's date by default
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setRequiredDate(tomorrow.toISOString().split('T')[0]);
      setStep(1);
      setConfirmedCorrect(false);
      setError('');
    }
  }, [targetDonor]);

  if (!isOpen || !targetDonor) return null;

  const handleProceedToReview = (e) => {
    e.preventDefault();
    if (!hospital.trim()) {
      setError('Please enter a hospital name');
      return;
    }
    if (!requiredDate) {
      setError('Please choose a valid date');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleSubmitRequest = async () => {
    if (!confirmedCorrect) {
      setError('Please check the confirmation box to submit');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await apiRequest('/requests', {
        method: 'POST',
        body: JSON.stringify({
          targetDonorId: targetDonor.id,
          bloodGroup,
          units: Number(units),
          city,
          area,
          hospital,
          requiredAt: new Date(requiredDate).toISOString(),
          urgency,
          details
        })
      });

      alert('Blood request sent successfully!');
      onSuccess();
    } catch (err) {
      setError(err.message || 'Failed to submit blood request');
    } finally {
      setLoading(false);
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
        padding: 'var(--space-16)',
        overflowY: 'auto'
      }}
    >
      <div
        className="aasra-card"
        style={{
          maxWidth: '520px',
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

        {step === 1 ? (
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
              Create Blood Request
            </h2>
            <p style={{ color: 'var(--color-muted-grey)', fontSize: '13px', marginBottom: 'var(--space-16)' }}>
              Addressing request to donor: <strong>{targetDonor.name}</strong>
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

            <form onSubmit={handleProceedToReview}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
                <SelectField
                  label="Blood group"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  options={BLOOD_GROUPS}
                  required
                />
                <InputField
                  label="Units"
                  type="number"
                  min="1"
                  max="10"
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
                <InputField
                  label="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
                <InputField
                  label="Area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  required
                />
              </div>

              <InputField
                label="Hospital"
                placeholder="Hospital name"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-12)' }}>
                <InputField
                  label="Required date"
                  type="date"
                  value={requiredDate}
                  onChange={(e) => setRequiredDate(e.target.value)}
                  required
                />
                <SelectField
                  label="Urgency"
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  options={URGENCIES}
                  required
                />
              </div>

              <div style={{ marginBottom: 'var(--space-16)' }}>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>
                  Additional details (optional)
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Please contact through the platform."
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-input)',
                    border: '1px solid var(--color-soft-stone)',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <Button type="submit" variant="primary" fullWidth>
                Review Request
              </Button>
            </form>

            <div className="footer-disclaimer">
              Donations through Aasra are free.
            </div>
          </div>
        ) : (
          /* Step 2: Review Request (Screen A2 mockup) */
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: 'var(--space-8)' }}>
              Review request
            </h2>
            <p style={{ color: 'var(--color-muted-grey)', fontSize: '13px', marginBottom: 'var(--space-16)' }}>
              Please verify the details below before submitting.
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
                <span style={{ color: 'var(--color-muted-grey)' }}>Blood group</span>
                <span style={{ fontWeight: 700, color: 'var(--color-deep-crimson)' }}>{bloodGroup}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Units</span>
                <span style={{ fontWeight: 600 }}>{units}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Location</span>
                <span style={{ fontWeight: 600 }}>{area}, {city}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Hospital</span>
                <span style={{ fontWeight: 600 }}>{hospital}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Required date</span>
                <span style={{ fontWeight: 600 }}>{requiredDate}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--color-soft-stone)' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Urgency</span>
                <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{urgency}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                <span style={{ color: 'var(--color-muted-grey)' }}>Sending to</span>
                <span style={{ fontWeight: 600 }}>{targetDonor.name}</span>
              </div>
            </div>

            {/* Warning verbatim (Screen A2) */}
            <div className="disclaimer-banner" style={{ marginBottom: 'var(--space-16)' }}>
              Aasra is free. Never offer or accept payment for blood donation.
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-20)' }}>
              <input
                type="checkbox"
                id="confirmCorrect"
                checked={confirmedCorrect}
                onChange={(e) => setConfirmedCorrect(e.target.checked)}
                style={{ accentColor: 'var(--color-deep-crimson)', width: '16px', height: '16px' }}
              />
              <label htmlFor="confirmCorrect" style={{ fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
                I confirm the information is correct
              </label>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
              <Button
                variant="primary"
                fullWidth
                disabled={!confirmedCorrect || loading}
                onClick={handleSubmitRequest}
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setStep(1)}
              >
                Edit Request
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
