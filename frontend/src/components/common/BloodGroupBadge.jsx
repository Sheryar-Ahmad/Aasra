import React from 'react';

export const BloodGroupBadge = ({ bloodGroup, size = 'medium' }) => {
  const isLarge = size === 'large';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isLarge ? '4px 14px' : '2px 8px',
        backgroundColor: 'var(--color-crimson-tint)',
        color: 'var(--color-deep-crimson)',
        borderRadius: '6px',
        fontSize: isLarge ? 'var(--font-size-blood-group)' : '16px',
        fontWeight: 'var(--font-weight-blood-group)',
        lineHeight: 1.2
      }}
    >
      {bloodGroup}
    </span>
  );
};
