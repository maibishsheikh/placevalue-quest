// src/components/gamification/StarRating.jsx
import React from 'react';

export default function StarRating({ stars = 0, max = 3, size = 'md' }) {
  const sizeMap = {
    sm: '0.9rem',
    md: '1.25rem',
    lg: '1.75rem',
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: sizeMap[size] || '1.25rem' }}>
      {[...Array(max)].map((_, i) => (
        <span
          key={i}
          style={{
            color: i < stars ? '#fbbf24' : 'rgba(255, 255, 255, 0.2)',
            filter: i < stars ? 'drop-shadow(0 0 6px rgba(251, 191, 36, 0.6))' : 'none',
            transition: 'all 0.3s ease',
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
