import React from 'react';
import { Search } from 'lucide-react';
import { Button } from './Button';

export const EmptyState = ({
  icon: Icon = Search,
  title = 'No donors found',
  description = 'Try another area or check again later.',
  actionLabel,
  onAction
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-32) var(--space-24)',
        textAlign: 'center',
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-card)',
        border: '1px solid var(--color-soft-stone)',
        margin: 'var(--space-16) 0'
      }}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-crimson-tint)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-deep-crimson)',
          marginBottom: 'var(--space-16)'
        }}
      >
        <Icon size={26} strokeWidth={2} />
      </div>
      <h3 style={{ fontSize: 'var(--font-size-card-heading)', fontWeight: 600, marginBottom: 'var(--space-8)' }}>
        {title}
      </h3>
      <p style={{ color: 'var(--color-muted-grey)', fontSize: 'var(--font-size-body)', maxWidth: '360px', marginBottom: actionLabel ? 'var(--space-16)' : 0 }}>
        {description}
      </p>
      {actionLabel && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
