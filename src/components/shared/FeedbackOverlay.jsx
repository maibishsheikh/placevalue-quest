// src/components/shared/FeedbackOverlay.jsx
import React from 'react';
import './FeedbackOverlay.css';

export default function FeedbackOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div className="feedback-backdrop" onClick={onContinue}>
      <div className={`feedback-card glass-card ${isCorrect ? 'is-correct' : 'is-wrong'} anim-bounce-in`} onClick={e => e.stopPropagation()}>
        <div className="feedback-icon-circle">
          <span>{isCorrect ? '🎉' : '💡'}</span>
        </div>
        <h3 className="feedback-title">
          {isCorrect ? 'Brilliant!' : 'Not Quite!'}
        </h3>
        {explanation && (
          <p className="feedback-explanation">
            {explanation}
          </p>
        )}
        <button className={isCorrect ? "btn-green feedback-btn" : "btn-primary feedback-btn"} onClick={onContinue}>
          {isCorrect ? 'Continue →' : 'Got it! Next →'}
        </button>
      </div>
    </div>
  );
}
