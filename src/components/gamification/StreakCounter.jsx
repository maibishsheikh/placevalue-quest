// src/components/gamification/StreakCounter.jsx
import React from 'react';

export default function StreakCounter({ streak = 0 }) {
  if (streak <= 0) return null;

  return (
    <div
      className="anim-bounce-in"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 12px',
        background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(245, 158, 11, 0.25))',
        border: '1.5px solid #f97316',
        borderRadius: '20px',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '0.92rem',
        color: '#fed7aa',
        boxShadow: '0 0 14px rgba(249, 115, 22, 0.4)',
      }}
    >
      <span style={{ fontSize: '1.1rem' }}>🔥</span>
      <span>{streak} Streak!</span>
    </div>
  );
}
