import React from 'react';

export const InputField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  required = false,
  icon: Icon,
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
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {Icon && (
          <div
            style={{
              position: 'absolute',
              left: '12px',
              color: 'var(--color-muted-grey)',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Icon size={18} />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          style={{
            width: '100%',
            height: '44px',
            padding: Icon ? '0 12px 0 40px' : '0 12px',
            backgroundColor: 'var(--color-white)',
            border: `1px solid ${error ? 'var(--color-deep-crimson)' : 'var(--color-soft-stone)'}`,
            borderRadius: 'var(--radius-input)',
            fontSize: 'var(--font-size-body)',
            color: 'var(--color-charcoal)',
            boxSizing: 'border-box',
            transition: 'border-color 150ms ease-out'
          }}
        />
      </div>
      {error ? (
        <p style={{ marginTop: 'var(--space-4)', fontSize: '12px', color: 'var(--color-deep-crimson)' }}>
          {error}
        </p>
      ) : helperText ? (
        <p style={{ marginTop: 'var(--space-4)', fontSize: '12px', color: 'var(--color-muted-grey)' }}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
};
