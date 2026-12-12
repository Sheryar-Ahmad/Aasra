import React from 'react';

export const StatusChip = ({ status, text }) => {
  const norm = (status || '').toLowerCase().replace(/\s+/g, '_');
  const label = text || status;

  let bg = 'var(--color-stone-tint)';
  let color = 'var(--color-charcoal)';
  let dotColor = 'var(--color-muted-grey)';

  if (norm === 'pending') {
    bg = 'var(--color-amber-tint)';
    color = '#7C561B';
    dotColor = 'var(--color-pending-amber)';
  } else if (norm === 'accepted') {
    bg = 'var(--color-green-tint)';
    color = 'var(--color-forest-green)';
    dotColor = 'var(--color-forest-green)';
  } else if (norm === 'fulfilled') {
    bg = 'var(--color-forest-green)';
    color = 'var(--color-white)';
    dotColor = 'var(--color-white)';
  } else if (norm === 'rejected') {
    bg = 'var(--color-crimson-tint)';
    color = 'var(--color-deep-crimson)';
    dotColor = 'var(--color-deep-crimson)';
  } else if (norm === 'cancelled' || norm === 'expired') {
    bg = 'var(--color-stone-tint)';
    color = 'var(--color-muted-grey)';
    dotColor = 'var(--color-muted-grey)';
  } else if (norm === 'available') {
    bg = 'var(--color-green-tint)';
    color = 'var(--color-forest-green)';
    dotColor = 'var(--color-forest-green)';
  } else if (norm === 'unavailable') {
    bg = 'var(--color-stone-tint)';
    color = 'var(--color-muted-grey)';
    dotColor = 'var(--color-muted-grey)';
  } else if (norm === 'urgent') {
    bg = 'var(--color-amber-tint)';
    color = '#8A5812';
    dotColor = 'var(--color-pending-amber)';
  } else if (norm === 'emergency') {
    bg = 'var(--color-crimson-tint)';
    color = 'var(--color-deep-crimson)';
    dotColor = 'var(--color-deep-crimson)';
  } else if (norm === 'routine') {
    bg = 'var(--color-stone-tint)';
    color = 'var(--color-charcoal)';
    dotColor = 'var(--color-muted-grey)';
  } else if (norm === 'open') {
    bg = 'var(--color-crimson-tint)';
    color = 'var(--color-deep-crimson)';
    dotColor = 'var(--color-deep-crimson)';
  } else if (norm === 'in_review') {
    bg = 'var(--color-amber-tint)';
    color = 'var(--color-pending-amber)';
    dotColor = 'var(--color-pending-amber)';
  } else if (norm === 'resolved') {
    bg = 'var(--color-green-tint)';
    color = 'var(--color-forest-green)';
    dotColor = 'var(--color-forest-green)';
  }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '3px 10px',
        borderRadius: '12px',
        backgroundColor: bg,
        color: color,
        fontSize: '12px',
        fontWeight: 500,
        lineHeight: 1.2
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: dotColor,
          display: 'inline-block'
        }}
      />
      {label}
    </span>
  );
};
