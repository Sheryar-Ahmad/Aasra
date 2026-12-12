import React from 'react';
import { Button } from './Button';

export const ConfirmationDialog = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Keep It',
  onConfirm,
  onCancel,
  isDangerous = false
}) => {
  if (!isOpen) return null;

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
        padding: 'var(--space-16)'
      }}
    >
      <div
        className="aasra-card"
        style={{
          maxWidth: '400px',
          width: '100%',
          textAlign: 'center',
          animation: 'fadeIn 150ms ease-out'
        }}
      >
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: 'var(--space-8)' }}>
          {title}
        </h3>
        <p style={{ color: 'var(--color-muted-grey)', fontSize: 'var(--font-size-body)', marginBottom: 'var(--space-24)' }}>
          {message}
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-12)', justifyContent: 'center' }}>
          <Button variant="neutral" onClick={onCancel} style={{ flex: 1 }}>
            {cancelLabel}
          </Button>
          <Button variant={isDangerous ? 'danger' : 'primary'} onClick={onConfirm} style={{ flex: 1 }}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
