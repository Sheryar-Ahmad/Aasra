import React from 'react';

export const Button = ({
  children,
  variant = 'primary', // primary | secondary | neutral | danger | text
  type = 'button',
  onClick,
  disabled = false,
  fullWidth = false,
  className = '',
  style = {}
}) => {
  const baseStyle = {
    fontFamily: 'var(--font-family)',
    fontSize: 'var(--font-size-button)',
    fontWeight: 'var(--font-weight-button)',
    height: '44px',
    padding: '0 20px',
    borderRadius: 'var(--radius-button)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all 150ms ease-out',
    border: 'none',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.6 : 1,
    ...style
  };

  let variantStyle = {};
  if (variant === 'primary') {
    variantStyle = {
      backgroundColor: 'var(--color-deep-crimson)',
      color: 'var(--color-white)',
      border: 'none'
    };
  } else if (variant === 'secondary') {
    variantStyle = {
      backgroundColor: 'transparent',
      color: 'var(--color-deep-crimson)',
      border: '1.5px solid var(--color-deep-crimson)'
    };
  } else if (variant === 'neutral') {
    variantStyle = {
      backgroundColor: 'var(--color-stone-tint)',
      color: 'var(--color-charcoal)',
      border: '1px solid var(--color-soft-stone)'
    };
  } else if (variant === 'danger') {
    variantStyle = {
      backgroundColor: 'var(--color-deep-crimson)',
      color: 'var(--color-white)',
      border: 'none'
    };
  } else if (variant === 'text') {
    variantStyle = {
      backgroundColor: 'transparent',
      color: 'var(--color-deep-crimson)',
      border: 'none',
      padding: '0 8px',
      height: 'auto'
    };
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...baseStyle, ...variantStyle }}
      className={className}
    >
      {children}
    </button>
  );
};
