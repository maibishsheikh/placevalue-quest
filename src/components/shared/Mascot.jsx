// src/components/shared/Mascot.jsx
import React from 'react';
import './Mascot.css';

export default function Mascot({ mood = 'curious', message, size = 'md' }) {
  const emoji = mood === 'celebrating' ? '🦉🎉' : mood === 'thinking' ? '🦉💭' : '🦉';

  return (
    <div className={`mascot-bubble-row size-${size}`}>
      <div className="mascot-avatar-circle anim-bounce-in">
        <span className="mascot-emoji">{emoji}</span>
      </div>
      {message && (
        <div className="mascot-speech-card">
          <p className="mascot-message-text">{message}</p>
        </div>
      )}
    </div>
  );
}
