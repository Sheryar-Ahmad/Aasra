import React from 'react';

export const LoadingSkeleton = ({ count = 3, height = 90 }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', width: '100%' }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            height: `${height}px`,
            backgroundColor: 'var(--color-stone-tint)',
            borderRadius: 'var(--radius-card)',
            border: '1px solid var(--color-soft-stone)',
            animation: 'pulse 1.5s infinite ease-in-out'
          }}
        />
      ))}
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};
