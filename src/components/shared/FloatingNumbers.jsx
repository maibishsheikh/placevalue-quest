// src/components/shared/FloatingNumbers.jsx
import React from 'react';
import './FloatingNumbers.css';

const SYMBOLS = ['10,000', '1,000', '100', '10', '1', 'TTh', 'Th', 'H', 'T', 'O', '47,382', '⭐', '✨', '🦉', '🎟️', '👑', '+', '='];

export default function FloatingNumbers() {
  return (
    <div className="floating-symbols-container" aria-hidden="true">
      {SYMBOLS.map((sym, i) => (
        <span
          key={i}
          className="floating-symbol"
          style={{
            left: `${(i * 5.8 + 2) % 94}%`,
            animationDelay: `${(i * 1.3) % 18}s`,
            animationDuration: `${14 + (i % 6) * 3}s`,
            fontSize: `${0.9 + (i % 3) * 0.4}rem`,
            opacity: 0.07 + (i % 3) * 0.03,
          }}
        >
          {sym}
        </span>
      ))}
    </div>
  );
}
