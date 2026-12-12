import React from 'react';

export const SelectField = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  error,
  required = false,
  disabled = false,
  style = {}
}) => {
  return (
    <div style={{ marginBottom: 'var(--space-16)', width: '100%', ...style }}>
      {label && (
        <label
          style={{
            display: 'block',
            marginBottom: 'var(--space-4)',
            fontSize: 'var(--font-size-body)',
            fontWeight: 500,
            color: 'var(--color-charcoal)'
          }}
        >
          {label} {required && <span style={{ color: 'var(--color-deep-crimson)' }}>*</span>}
        </label>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        style={{
          width: '100%',
          height: '44px',
          padding: '0 12px',
          backgroundColor: 'var(--color-white)',
          border: `1px solid ${error ? 'var(--color-deep-crimson)' : 'var(--color-soft-stone)'}`,
          borderRadius: 'var(--radius-input)',
          fontSize: 'var(--font-size-body)',
          color: 'var(--color-charcoal)',
          boxSizing: 'border-box',
          cursor: 'pointer'
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const text = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={val} value={val}>
              {text}
            </option>
          );
        })}
      </select>
      {error && (
        <p style={{ marginTop: 'var(--space-4)', fontSize: '12px', color: 'var(--color-deep-crimson)' }}>
          {error}
        </p>
      )}
    </div>
  );
};
